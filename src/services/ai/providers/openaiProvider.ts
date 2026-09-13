export interface OpenAIConfig {
  apiKey: string;
  model: string;
  baseUrl: string;
  maxTokens: number;
  temperature: number;
}

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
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

const DEFAULT_CONFIG: OpenAIConfig = {
  apiKey: '',
  model: 'gpt-4o',
  baseUrl: 'https://api.openai.com/v1',
  maxTokens: 2048,
  temperature: 0.7,
};

export class OpenAIProvider {
  private config: OpenAIConfig;

  constructor(config: Partial<OpenAIConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  private getHeaders(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${this.config.apiKey}`,
    };
  }

  async chat(messages: ChatMessage[]): Promise<ChatCompletionResponse> {
    if (!this.config.apiKey) {
      return this.mockResponse(messages);
    }
    try {
      const response = await fetch(`${this.config.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          model: this.config.model,
          messages,
          max_tokens: this.config.maxTokens,
          temperature: this.config.temperature,
        }),
      });
      if (!response.ok) {
        const error = await response.json().catch(() => ({}));
        throw new Error(error.error?.message || `HTTP ${response.status}`);
      }
      const data = await response.json();
      return {
        content: data.choices[0].message.content,
        tokensUsed: data.usage?.total_tokens || 0,
        finishReason: data.choices[0].finish_reason || 'stop',
      };
    } catch (error) {
      console.error('OpenAI API error:', error);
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
      const response = await fetch(`${this.config.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          model: this.config.model,
          messages,
          max_tokens: this.config.maxTokens,
          temperature: this.config.temperature,
          stream: true,
        }),
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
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
            if (data === '[DONE]') {
              yield { content: '', done: true };
              return;
            }
            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content || '';
              if (content) {
                yield { content, done: false };
              }
            } catch { /* skip invalid JSON */ }
          }
        }
      }
    } catch (error) {
      console.error('Stream error:', error);
      const mock = this.getMockContent(messages);
      const words = mock.split(' ');
      for (const word of words) {
        yield { content: word + ' ', done: false };
      }
      yield { content: '', done: true };
    }
  }

  countTokens(text: string): number {
    return Math.ceil(text.length / 4);
  }

  private getMockContent(messages: ChatMessage[]): string {
    const last = messages[messages.length - 1]?.content || '';
    if (last.toLowerCase().includes('grammar')) {
      return 'This is a grammar explanation. In English, tenses indicate when an action occurs. The present simple tense (e.g., "I walk") describes habits and general truths. The past simple (e.g., "I walked") describes completed actions.';
    }
    if (last.toLowerCase().includes('vocabulary') || last.toLowerCase().includes('definition')) {
      return 'The word means: a fundamental truth or principle. It is commonly used in academic and professional contexts. Example: "The fundamental truth of the matter is that we need to collaborate more effectively."';
    }
    return 'This is a helpful response about your English learning question. Keep practicing and you will improve! Remember, consistency is the key to language mastery.';
  }

  private async mockResponse(messages: ChatMessage[]): Promise<ChatCompletionResponse> {
    return {
      content: this.getMockContent(messages),
      tokensUsed: this.countTokens(this.getMockContent(messages)),
      finishReason: 'stop',
    };
  }

  setApiKey(key: string): void {
    this.config.apiKey = key;
  }

  setModel(model: string): void {
    this.config.model = model;
  }

  isConfigured(): boolean {
    return this.config.apiKey.length > 0;
  }
}

export function createOpenAIProvider(apiKey?: string): OpenAIProvider {
  return new OpenAIProvider({
    apiKey: apiKey || '',
    model: 'gpt-4o',
    baseUrl: 'https://api.openai.com/v1',
  });
}
