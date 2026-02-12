export class LlmConfig {
  provider: 'openai' | 'anthropic';
  apiKey: string;
  baseURL?: string;
  model?: string;
}
