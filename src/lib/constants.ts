// lib/constants.ts

export const API_ENDPOINTS = {
  CHAT: '/api/chat',
  ANALYTICS: '/api/analytics',
  MODELS: '/api/models',
  USERS: '/api/users',
  BILLING: '/api/billing',
  STREAM: '/api/simulate-stream',
};

export const CHART_COLORS = {
  PRIMARY: '#3B82F6',
  SECONDARY: '#8B5CF6',
  SUCCESS: '#10B981',
  WARNING: '#F59E0B',
  DANGER: '#EF4444',
  INFO: '#06B6D4',
  
  GRADIENT: [
    '#3B82F6',
    '#10B981',
    '#8B5CF6',
    '#F59E0B',
    '#EF4444',
    '#EC4899',
    '#06B6D4',
  ],
};

export const AI_MODELS = [
  {
    id: '1',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    description: 'Most capable GPT-4 model with 128K context window',
    costPerToken: 0.01,
    maxTokens: 128000,
    contextWindow: 128000,
    status: 'active' as const,
    capabilities: ['Text Generation', 'Code', 'Reasoning', 'Creativity'],
  },
  {
    id: '2',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    description: 'Most powerful Claude model for complex tasks',
    costPerToken: 0.015,
    maxTokens: 200000,
    contextWindow: 200000,
    status: 'active' as const,
    capabilities: ['Long Context', 'Document Analysis', 'Reasoning'],
  },
  {
    id: '3',
    name: 'Gemini Pro',
    provider: 'Google',
    description: 'Google\'s advanced multimodal model',
    costPerToken: 0.008,
    maxTokens: 32768,
    contextWindow: 32768,
    status: 'active' as const,
    capabilities: ['Multimodal', 'Code', 'Translation'],
  },
  {
    id: '4',
    name: 'Llama 3 70B',
    provider: 'Meta',
    description: 'Open source large language model',
    costPerToken: 0.005,
    maxTokens: 8192,
    contextWindow: 8192,
    status: 'maintenance' as const,
    capabilities: ['Open Source', 'Commercial Use', 'Fine-tuning'],
  },
];