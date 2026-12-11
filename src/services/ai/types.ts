export interface AIMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface AISendOptions {
  temperature?: number;
  maxTokens?: number;
}

export interface AIProvider {
  sendMessage(messages: AIMessage[], options?: AISendOptions): Promise<AIMessage>;
  sendMessageStream?(messages: AIMessage[], options?: AISendOptions): AsyncGenerator<string>;
  /** False when the provider runs entirely on-device. */
  readonly isRealProvider?: boolean;
}

export interface AIProviderConfig {
  type: 'mock' | 'openai';
  apiKey?: string;
  baseUrl?: string;
  model?: string;
}
