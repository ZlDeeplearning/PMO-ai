import { registerAs } from '@nestjs/config';
import { LlmConfig } from './llm.config';

export default registerAs('llm', (): LlmConfig => ({
  provider: (process.env.LLM_PROVIDER as 'openai' | 'anthropic') || 'openai',
  apiKey: process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY || '',
  baseURL: process.env.LLM_BASE_URL,
  model: process.env.LLM_MODEL,
}));
