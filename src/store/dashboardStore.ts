import { create } from 'zustand';

interface DashboardState {
  // Stats
  totalUsers: number;
  totalRequests: number;
  activeSessions: number;
  revenue: number;
  
  // Charts data
  usageData: Array<{ date: string; requests: number }>;
  revenueData: Array<{ month: string; revenue: number }>;
  modelUsageData: Array<{ model: string; percentage: number }>;
  
  // UI State
  selectedPeriod: 'day' | 'week' | 'month' | 'year';
  isLoading: boolean;
  
  // Actions
  setSelectedPeriod: (period: 'day' | 'week' | 'month' | 'year') => void;
  updateStats: (stats: Partial<DashboardState>) => void;
  simulateRealTimeUpdate: () => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  totalUsers: 12543,
  totalRequests: 892456,
  activeSessions: 342,
  revenue: 45890,
  
  usageData: [
    { date: 'Jan', requests: 4000 },
    { date: 'Feb', requests: 3000 },
    { date: 'Mar', requests: 5000 },
    { date: 'Apr', requests: 2780 },
    { date: 'May', requests: 1890 },
    { date: 'Jun', requests: 2390 },
  ],
  
  revenueData: [
    { month: 'Jan', revenue: 4000 },
    { month: 'Feb', revenue: 3000 },
    { month: 'Mar', revenue: 5000 },
    { month: 'Apr', revenue: 2780 },
    { month: 'May', revenue: 1890 },
    { month: 'Jun', revenue: 2390 },
  ],
  
  modelUsageData: [
    { model: 'GPT-4', percentage: 40 },
    { model: 'Claude', percentage: 25 },
    { model: 'Gemini', percentage: 20 },
    { model: 'Custom', percentage: 15 },
  ],
  
  selectedPeriod: 'month',
  isLoading: false,
  
  setSelectedPeriod: (period) => set({ selectedPeriod: period }),
  
  updateStats: (stats) => set((state) => ({ ...state, ...stats })),
  
  simulateRealTimeUpdate: () => {
    set((state) => ({
      activeSessions: state.activeSessions + Math.floor(Math.random() * 10) - 3,
      totalRequests: state.totalRequests + Math.floor(Math.random() * 100),
      revenue: state.revenue + Math.floor(Math.random() * 100),
    }));
  },
}));