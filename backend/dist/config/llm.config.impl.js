"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const config_1 = require("@nestjs/config");
exports.default = (0, config_1.registerAs)('llm', () => ({
    provider: process.env.LLM_PROVIDER || 'openai',
    apiKey: process.env.OPENAI_API_KEY || process.env.ANTHROPIC_API_KEY || '',
    baseURL: process.env.LLM_BASE_URL,
    model: process.env.LLM_MODEL,
}));
//# sourceMappingURL=llm.config.impl.js.map