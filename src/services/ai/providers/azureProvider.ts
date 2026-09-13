export interface AzureConfig {
  apiKey: string;
  endpoint: string;
  deploymentName: string;
  apiVersion: string;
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

const DEFAULT_CONFIG: AzureConfig = {
  apiKey: '',
  endpoint: '',
  deploymentName: 'gpt-4o',
  apiVersion: '2024-02-01',
  maxTokens: 2048,
  temperature: 0.7,
};

export class AzureOpenAIProvider {
  private config: AzureConfig;

  constructor(config: Partial<AzureConfig> = {}) {
    this.config = { ...DEFAULT_CONFIG, ...config };
  }

  private getUrl(): string {
    return `${this.config.endpoint}/openai/deployments/${this.config.deploymentName}/chat/completions?api-version=${this.config.apiVersion}`;
  }

  private getHeaders(): Record<string, string> {
    return {
      'Content-Type': 'application/json',
      'api-key': this.config.apiKey,
    };
  }

  async chat(messages: ChatMessage[]): Promise<ChatCompletionResponse> {
    if (!this.config.apiKey || !this.config.endpoint) {
      return this.mockResponse(messages);
    }
    try {
      const response = await fetch(this.getUrl(), {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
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
      console.error('Azure OpenAI API error:', error);
      return this.mockResponse(messages);
    }
  }

  async *streamChat(messages: ChatMessage[]): AsyncGenerator<StreamChunk> {
    if (!this.config.apiKey || !this.config.endpoint) {
      const mock = this.getMockContent();
      const words = mock.split(' ');
      for (const word of words) {
        yield { content: word + ' ', done: false };
      }
      yield { content: '', done: true };
      return;
    }
    try {
      const response = await fetch(this.getUrl(), {
        method: 'POST',
        headers: this.getHeaders(),
        body: JSON.stringify({
          messages,
          max_tokens: this.config.maxTokens,
          temperature: this.config.temperature,
          stream: true,
        }),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const reader = response.body?.getReader();
      if (!reader) throw new Error('No body');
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
              if (content) yield { content, done: false };
            } catch { /* skip */ }
          }
        }
      }
    } catch (error) {
      console.error('Azure stream error:', error);
      const mock = this.getMockContent();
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

  private getMockContent(): string {
    return 'Azure OpenAI provides enterprise-grade AI capabilities. For your English learning, I suggest using the translation and grammar features regularly.';
  }

  private async mockResponse(_messages: ChatMessage[]): Promise<ChatCompletionResponse> {
    const content = this.getMockContent();
    return {
      content,
      tokensUsed: this.countTokens(content),
      finishReason: 'stop',
    };
  }

  setApiKey(key: string): void {
    this.config.apiKey = key;
  }

  setEndpoint(endpoint: string): void {
    this.config.endpoint = endpoint;
  }

  isConfigured(): boolean {
    return this.config.apiKey.length > 0 && this.config.endpoint.length > 0;
  }
}

export function createAzureProvider(apiKey?: string, endpoint?: string): AzureOpenAIProvider {
  return new AzureOpenAIProvider({ apiKey: apiKey || '', endpoint: endpoint || '' });
}
