export interface AnthropicConfig {
  apiKey: string;
  model: string;
  baseUrl: string;
  maxTokens: number;
  temperature: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface ChatCompletionResponse {
  content: string;
  tokensUsed: number;
  finishReason: string;
}

export interface StreamChunk {
  content: string;
  done: boolean;
}

const DEFAULT_CONFIG: AnthropicConfig = {
  apiKey: '',
  model: 'claude-sonnet-4-20250514',
  baseUrl: 'https://api.anthropic.com/v1',
  maxTokens: 2048,
  temperature: 0.7,
};

export class AnthropicProvider {
  private config: AnthropicConfig;

  constructor(config: Partial<AnthropicConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  private getHeaders(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      'x-api-key': this.config.apiKey,
      'anthropic-version': '2023-06-01',
    };
  }

  async chat(messages: ChatMessage[]): Promise<ChatCompletionResponse> {
    if (!this.config.apiKey) {
      return this.mockResponse(messages);
    }
    try {
      const systemMessage = messages.find((m) => m.role === 'user')?.content || '';
      const chatMessages = messages.filter((m) => m.role !== 'system');
      const response = await fetch(`${this.config.baseUrl}/messages`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          model: this.config.model,
          max_tokens: this.config.maxTokens,
          temperature: this.config.temperature,
          system: `You are a helpful English learning assistant for LinguaRead app. Be concise and encouraging.`,
          messages: chatMessages,
        }),
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error?.message || `HTTP ${response.status}`);
      }
      const data = await response.json();
      return {
        content: data.content[0].text,
        tokensUsed: (data.usage?.input_tokens || 0) + (data.usage?.output_tokens || 0),
        finishReason: data.stop_reason || 'end_turn',
      };
    } catch (error) {
      console.error('Anthropic API error:', error);
      return this.mockResponse(messages);
    }
  }

  async *streamChat(messages: ChatMessage[]): AsyncGenerator<StreamChunk> {
    if (!this.config.apiKey) {
      const mock = this.getMockContent(messages);
      const words = mock.split(' ');
      for (const word of words) {
        yield { content: word + ' ', done: false };
      }
      yield { content: '', done: true };
      return;
    }
    try {
      const chatMessages = messages.filter((m) => m.role !== 'system');
      const response = await fetch(`${this.config.baseUrl}/messages`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          model: this.config.model,
          max_tokens: this.config.maxTokens,
          temperature: this.config.temperature,
          system: `You are a helpful English learning assistant for LinguaRead app.`,
          messages: chatMessages,
          stream: true,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const reader = response.body?.getReader();
      if (!reader) throw new Error('No response body');
      const decoder = new TextDecoder();
      let buffer = '';
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            try {
              const parsed = JSON.parse(data);
              if (parsed.type === 'content_block_delta') {
                yield { content: parsed.delta?.text || '', done: false };
              }
              if (parsed.type === 'message_stop') {
                yield { content: '', done: true };
                return;
              }
            } catch { /* skip */ }
          }
        }
      }
    } catch (error) {
      console.error('Anthropic stream error:', error);
      const mock = this.getMockContent(messages);
      const words = mock.split(' ');
      for (const word of words) {
        yield { content: word + ' ', done: false };
      }
      yield { content: '', done: true };
    }
  }

  countTokens(text: string): number {
    return Math.ceil(text.length / 3.5);
  }

  private getMockContent(messages: ChatMessage[]): string {
    return 'As your English learning assistant, I recommend focusing on daily practice. Try reading one article per day and noting new vocabulary. Consistent practice leads to rapid improvement!';
  }

  private async mockResponse(messages: ChatMessage[]): Promise<ChatCompletionResponse> {
    return {
      content: this.getMockContent(messages),
      tokensUsed: this.countTokens(this.getMockContent(messages)),
      finishReason: 'end_turn',
    };
  }

  setApiKey(key: string): void {
    this.config.apiKey = key;
  }

  isConfigured(): boolean {
    return this.config.apiKey.length > 0;
  }
}

export function createAnthropicProvider(apiKey?: string): AnthropicProvider {
  return new AnthropicProvider({ apiKey: apiKey || '' });
}
