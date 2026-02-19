import { faker } from '@faker-js/faker';

// Generate mock users
export const generateUsers = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: `user_${i + 1}`,
    name: faker.person.fullName(),
    email: faker.internet.email(),
    avatar: faker.image.avatar(),
    plan: faker.helpers.arrayElement(['free', 'pro', 'enterprise']),
    status: faker.helpers.arrayElement(['active', 'inactive', 'suspended']),
    lastActive: faker.date.recent(),
    requestsThisMonth: faker.number.int({ min: 0, max: 10000 }),
    joined: faker.date.past(),
  }));
};

// Generate mock requests
export const generateRequests = (count: number) => {
  const models = ['GPT-4', 'Claude 3', 'Gemini Pro', 'Llama 3', 'Custom'];
  const statuses = ['success', 'error', 'processing'];
  
  return Array.from({ length: count }, (_, i) => ({
    id: `req_${i + 1}`,
    userId: `user_${faker.number.int({ min: 1, max: 50 })}`,
    model: faker.helpers.arrayElement(models),
    prompt: faker.lorem.sentence(),
    response: faker.lorem.paragraph(),
    tokens: faker.number.int({ min: 100, max: 2000 }),
    cost: parseFloat(faker.commerce.price({ min: 0.01, max: 0.5 })),
    latency: faker.number.int({ min: 100, max: 5000 }),
    status: faker.helpers.arrayElement(statuses),
    timestamp: faker.date.recent(),
    duration: faker.number.int({ min: 1, max: 10 }),
  }));
};

// Generate mock analytics
export const generateAnalytics = (days: number) => {
  return Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    return {
      date: date.toISOString().split('T')[0],
      requests: faker.number.int({ min: 1000, max: 10000 }),
      users: faker.number.int({ min: 50, max: 500 }),
      revenue: faker.number.float({ min: 1000, max: 10000, fractionDigits: 2 }),
      errors: faker.number.int({ min: 0, max: 100 }),
      avgLatency: faker.number.int({ min: 100, max: 500 }),
    };
  }).reverse();
};

// Generate mock model usage
export const generateModelUsage = () => {
  const models = ['GPT-4', 'Claude 3', 'Gemini Pro', 'Llama 3', 'Custom'];
  
  return models.map((model) => ({
    model,
    percentage: faker.number.float({ min: 5, max: 40, fractionDigits: 1 }),
    requests: faker.number.int({ min: 1000, max: 10000 }),
    avgTokens: faker.number.int({ min: 500, max: 2000 }),
    avgCost: faker.number.float({ min: 0.05, max: 0.3, fractionDigits: 3 }),
    successRate: faker.number.float({ min: 85, max: 99.9, fractionDigits: 1 }),
  }));
};

// Generate mock activity
export const generateActivity = (count: number) => {
  const actions = [
    'Text Completion',
    'Image Generation',
    'Code Generation',
    'Translation',
    'Summarization',
    'Data Analysis',
    'Chat Completion',
  ];
  
  const statuses = ['success', 'error', 'warning'];
  
  return Array.from({ length: count }, (_, i) => {
    const action = faker.helpers.arrayElement(actions);
    const status = faker.helpers.arrayElement(statuses);
    
    return {
      id: `act_${i + 1}`,
      user: faker.internet.email(),
      action,
      model: faker.helpers.arrayElement(['GPT-4', 'Claude 3', 'Gemini Pro']),
      timestamp: faker.date.recent(),
      status,
      tokens: status === 'success' ? faker.number.int({ min: 100, max: 2000 }) : 0,
      duration: status === 'success' ? faker.number.float({ min: 0.5, max: 5, fractionDigits: 1 }) : 0,
      cost: status === 'success' ? parseFloat(faker.commerce.price({ min: 0.01, max: 0.2 })) : 0,
    };
  });
};

// Dashboard stats
export const dashboardStats = {
  totalUsers: 12543,
  activeUsers: 3421,
  totalRequests: 892456,
  requestsToday: 12432,
  revenue: 45890.42,
  revenueGrowth: 18.7,
  avgResponseTime: 245,
  errorRate: 2.1,
};

// Real-time update simulation
export const simulateRealTimeUpdate = () => {
  return {
    activeUsers: dashboardStats.activeUsers + Math.floor(Math.random() * 20) - 10,
    requestsToday: dashboardStats.requestsToday + Math.floor(Math.random() * 100),
    revenue: parseFloat((dashboardStats.revenue + Math.random() * 10).toFixed(2)),
    timestamp: new Date().toISOString(),
  };
};

// Mock data export
export const MOCK_DATA = {
  USERS: generateUsers(50),
  REQUESTS: generateRequests(1000),
  ANALYTICS: generateAnalytics(30),
  MODEL_USAGE: generateModelUsage(),
  ACTIVITY: generateActivity(20),
  STATS: dashboardStats,
};

// Type definitions for mock data
export interface MockUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: string;
  status: string;
  lastActive: Date;
  requestsThisMonth: number;
  joined: Date;
}

export interface MockRequest {
  id: string;
  userId: string;
  model: string;
  prompt: string;
  response: string;
  tokens: number;
  cost: number;
  latency: number;
  status: string;
  timestamp: Date;
  duration: number;
}

export interface AnalyticsData {
  date: string;
  requests: number;
  users: number;
  revenue: number;
  errors: number;
  avgLatency: number;
}

export interface ModelUsageData {
  model: string;
  percentage: number;
  requests: number;
  avgTokens: number;
  avgCost: number;
  successRate: number;
}

export interface ActivityData {
  id: string;
  user: string;
  action: string;
  model: string;
  timestamp: Date;
  status: string;
  tokens: number;
  duration: number;
  cost: number;
}