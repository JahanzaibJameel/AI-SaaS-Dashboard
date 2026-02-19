import { create } from 'zustand';
import { AIModel, ChatMessage, ApiResponse } from '@/types';

interface AIError {
  code: string;
  message: string;
  timestamp: Date;
}

interface AIState {
  // AI Models
  models: AIModel[];
  selectedModel: AIModel | null;
  modelsLoading: boolean;
  modelsError: AIError | null;

  // Chat
  messages: ChatMessage[];
  currentPrompt: string;
  isStreaming: boolean;
  streamedResponse: string;
  chatError: AIError | null;

  // Configuration
  temperature: number;
  maxTokens: number;
  topP: number;

  // Actions
  setSelectedModel: (model: AIModel | string) => void;
  setCurrentPrompt: (prompt: string) => void;
  addMessage: (message: ChatMessage) => void;
  startStreaming: () => void;
  updateStreamedResponse: (chunk: string) => void;
  stopStreaming: () => void;
  sendPrompt: () => Promise<void>;
  resetChat: () => void;
  updateModelStatus: (modelId: string, status: AIModel['status']) => void;
  setError: (error: AIError | null, type: 'chat' | 'models') => void;
  clearErrors: () => void;
}

const initialModels: AIModel[] = [
  {
    id: '1',
    name: 'GPT-4 Turbo',
    provider: 'OpenAI',
    version: 'gpt-4-turbo',
    capabilities: ['chat', 'completion'],
    maxTokens: 128000,
    contextWindow: 128000,
    costPerToken: 0.01,
    status: 'active',
    rateLimit: {
      requestsPerMinute: 60,
      tokensPerMinute: 100000,
    },
  },
  {
    id: '2',
    name: 'Claude 3 Opus',
    provider: 'Anthropic',
    version: 'claude-3-opus',
    capabilities: ['chat', 'completion'],
    maxTokens: 200000,
    contextWindow: 200000,
    costPerToken: 0.015,
    status: 'active',
    rateLimit: {
      requestsPerMinute: 50,
      tokensPerMinute: 80000,
    },
  },
  {
    id: '3',
    name: 'Gemini Pro',
    provider: 'Google',
    version: 'gemini-pro',
    capabilities: ['chat', 'completion'],
    maxTokens: 32768,
    contextWindow: 32768,
    costPerToken: 0.008,
    status: 'active',
    rateLimit: {
      requestsPerMinute: 60,
      tokensPerMinute: 32000,
    },
  },
  {
    id: '4',
    name: 'Llama 3 70B',
    provider: 'Meta',
    version: 'llama-3-70b',
    capabilities: ['chat', 'completion'],
    maxTokens: 8192,
    contextWindow: 8192,
    costPerToken: 0.005,
    status: 'maintenance',
  },
];

export const useAIStore = create<AIState>((set, get) => ({
  // Initial state
  models: initialModels,
  selectedModel: initialModels[0],
  modelsLoading: false,
  modelsError: null,

  messages: [
    {
      id: '1',
      role: 'assistant',
      content: 'Hello! I\'m your AI assistant. How can I help you today?',
      timestamp: new Date(Date.now() - 3600000),
      model: 'GPT-4 Turbo',
    },
  ],

  currentPrompt: '',
  isStreaming: false,
  streamedResponse: '',
  chatError: null,

  temperature: 0.7,
  maxTokens: 1000,
  topP: 0.9,

  // Actions
  setSelectedModel: (modelOrId) => {
    if (typeof modelOrId === 'string') {
      const model = get().models.find(m => m.id === modelOrId);
      if (model) set({ selectedModel: model });
    } else {
      set({ selectedModel: modelOrId });
    }
  },

  setCurrentPrompt: (prompt) => set({ currentPrompt: prompt }),

  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
    })),

  startStreaming: () => set({
    isStreaming: true,
    streamedResponse: '',
    chatError: null
  }),

  updateStreamedResponse: (chunk) =>
    set((state) => ({
      streamedResponse: state.streamedResponse + chunk,
    })),

  stopStreaming: () => set({ isStreaming: false }),

  sendPrompt: async () => {
    const { currentPrompt, selectedModel, temperature, maxTokens, topP } = get();

    if (!currentPrompt.trim()) {
      set({
        chatError: {
          code: 'EMPTY_PROMPT',
          message: 'Please enter a message',
          timestamp: new Date(),
        }
      });
      return;
    }

    if (!selectedModel) {
      set({
        chatError: {
          code: 'NO_MODEL_SELECTED',
          message: 'Please select an AI model',
          timestamp: new Date(),
        }
      });
      return;
    }

    try {
      // Add user message
      const userMessage: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        content: currentPrompt,
        timestamp: new Date(),
        model: selectedModel.name,
      };

      get().addMessage(userMessage);
      get().startStreaming();
      set({ currentPrompt: '' });

      // Simulate API call (replace with actual API)
      const response = await simulateAIResponse(currentPrompt, selectedModel);

      // Add assistant message
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response,
        timestamp: new Date(),
        model: selectedModel.name,
        tokens: Math.floor(response.length / 4), // Rough token estimation
      };

      get().addMessage(assistantMessage);
      get().stopStreaming();

    } catch (error) {
      set({
        chatError: {
          code: 'API_ERROR',
          message: error instanceof Error ? error.message : 'An error occurred',
          timestamp: new Date(),
        },
        isStreaming: false,
      });
    }
  },

  resetChat: () => set({
    messages: [],
    currentPrompt: '',
    isStreaming: false,
    streamedResponse: '',
    chatError: null,
  }),

  updateModelStatus: (modelId, status) =>
    set((state) => ({
      models: state.models.map((model) =>
        model.id === modelId ? { ...model, status } : model
      ),
    })),

  setError: (error, type) =>
    set({
      [type === 'chat' ? 'chatError' : 'modelsError']: error,
    }),

  clearErrors: () => set({
    chatError: null,
    modelsError: null,
  }),
}));

// Helper function to simulate AI response (replace with actual API call)
async function simulateAIResponse(prompt: string, model: AIModel): Promise<string> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

  // Simulate potential errors
  if (Math.random() < 0.05) {
    throw new Error('API rate limit exceeded');
  }

  // Generate a mock response based on the prompt
  const responses = [
    `I understand you're asking about "${prompt.substring(0, 50)}...". Let me help you with that.`,
    `That's an interesting question about ${prompt.split(' ')[0]}. Here's what I can tell you:`,
    `Based on your query "${prompt}", I can provide the following insights:`,
    `I'd be happy to help you with "${prompt}". Here's my response:`,
  ];

  const baseResponse = responses[Math.floor(Math.random() * responses.length)];
  const additionalContent = ` This is a simulated response from ${model.name}. In a real implementation, this would be generated by the actual AI model with proper context awareness and intelligent responses.`;

  return baseResponse + additionalContent;
}