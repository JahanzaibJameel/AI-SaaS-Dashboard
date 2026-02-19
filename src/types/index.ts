// Core Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  role: 'admin' | 'user' | 'viewer';
  plan: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'inactive' | 'suspended';
  lastLogin?: Date;
  createdAt: Date;
}

export interface AIRequest {
  id: string;
  userId: string;
  model: string;
  prompt: string;
  response?: string;
  tokens: number;
  cost: number;
  latency: number;
  status: 'success' | 'error' | 'processing' | 'cancelled';
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface AIModel {
  id: string;
  name: string;
  provider: string;
  version: string;
  description?: string;
  capabilities: string[];
  maxTokens: number;
  contextWindow: number;
  costPerToken: number;
  status: 'active' | 'maintenance' | 'offline';
  rateLimit?: {
    requestsPerMinute: number;
    tokensPerMinute: number;
  };
  endpoints?: {
    chat: string;
    completion: string;
    embeddings: string;
  };
}

// Dashboard Types
export interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  totalRequests: number;
  requestsToday: number;
  revenue: number;
  revenueGrowth: number;
  avgResponseTime: number;
  errorRate: number;
  topModels: Array<{
    model: string;
    requests: number;
    growth: number;
  }>;
}

export interface TimeSeriesData {
  date: string;
  value: number;
  category?: string;
}

export interface ChartData {
  labels: string[];
  datasets: Array<{
    label: string;
    data: number[];
    backgroundColor: string;
    borderColor: string;
    borderWidth: number;
    fill?: boolean;
  }>;
}

// Analytics Types
export interface AnalyticsFilter {
  period: 'day' | 'week' | 'month' | 'year' | 'custom';
  startDate?: Date;
  endDate?: Date;
  models?: string[];
  users?: string[];
}

export interface AnalyticsResponse {
  summary: {
    totalRequests: number;
    totalUsers: number;
    totalRevenue: number;
    avgLatency: number;
    errorRate: number;
  };
  trends: TimeSeriesData[];
  byModel: Array<{
    model: string;
    requests: number;
    tokens: number;
    cost: number;
    successRate: number;
  }>;
  byUser: Array<{
    userId: string;
    userName: string;
    requests: number;
    tokens: number;
    cost: number;
  }>;
}

// Chat & Streaming Types
export interface ChatMessage {
  id: string;
  role: 'system' | 'user' | 'assistant';
  content: string;
  timestamp: Date;
  model?: string;
  tokens?: number;
  metadata?: Record<string, any>;
}

export interface ChatSession {
  id: string;
  userId: string;
  title: string;
  messages: ChatMessage[];
  model: string;
  createdAt: Date;
  updatedAt: Date;
  tokenCount: number;
  cost: number;
}

export interface StreamChunk {
  type: 'text' | 'error' | 'done' | 'metadata';
  data: string | Record<string, any>;
  messageId?: string;
  timestamp?: number;
}

// Billing Types
export interface Subscription {
  id: string;
  userId: string;
  plan: 'free' | 'pro' | 'enterprise';
  status: 'active' | 'canceled' | 'past_due' | 'trialing';
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  price: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly';
}

export interface Invoice {
  id: string;
  userId: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  status: 'paid' | 'pending' | 'failed';
  dueDate: Date;
  paidAt?: Date;
  items: Array<{
    description: string;
    amount: number;
    quantity: number;
  }>;
}

// Settings Types
export interface UserSettings {
  theme: 'light' | 'dark' | 'system';
  language: string;
  timezone: string;
  dateFormat: string;
  notifications: {
    email: boolean;
    push: boolean;
    desktop: boolean;
  };
  aiSettings: {
    defaultModel: string;
    temperature: number;
    maxTokens: number;
    topP: number;
    frequencyPenalty: number;
    presencePenalty: number;
  };
  apiSettings: {
    rateLimit: number;
    timeout: number;
    retryAttempts: number;
  };
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, any>;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    hasMore?: boolean;
  };
}

export interface PaginatedResponse<T = any> {
  items: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Real-time Types
export interface RealTimeEvent {
  type: 'stats_update' | 'new_request' | 'model_status_change' | 'user_activity';
  data: Record<string, any>;
  timestamp: Date;
}

// Export all types
export type {
  User as UserType,
  AIRequest as AIRequestType,
  AIModel as AIModelType,
  DashboardStats as DashboardStatsType,
  TimeSeriesData as TimeSeriesDataType,
  ChartData as ChartDataType,
  AnalyticsFilter as AnalyticsFilterType,
  AnalyticsResponse as AnalyticsResponseType,
  ChatMessage as ChatMessageType,
  ChatSession as ChatSessionType,
  StreamChunk as StreamChunkType,
  Subscription as SubscriptionType,
  Invoice as InvoiceType,
  UserSettings as UserSettingsType,
  ApiResponse as ApiResponseType,
  PaginatedResponse as PaginatedResponseType,
  RealTimeEvent as RealTimeEventType,
};