'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Users,
  Zap,
  Brain,
  Sparkles,
  Activity,
  BarChart3,
  PieChart,
  Globe,
  Cpu,
  Eye,
  Target,
  Rocket,
  Star,
  Settings,
  MessageSquare,
  Mic,
  Camera,
  Video,
  Phone,
  Mail,
  Search,
  Filter,
  ArrowUpDown as Sort,
  Grid,
  List,
  Calendar,
  Clock,
  Timer,
  Play,
  Pause,
  Square as Stop,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Music,
  Headphones,
  Speaker,
  Radio,
  Wifi,
  Bluetooth,
  Battery,
  Power,
  Home,
  User,
  Heart,
  Bookmark,
  Bot,
  Share,
  Download,
  Upload,
  RefreshCw,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Maximize,
  Minimize,
  X,
  Check,
  Plus,
  Minus,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUp,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Move,
  Copy,
  Scissors,
  Edit,
  Save,
  Trash,
} from 'lucide-react';
import StatsCards from '@/components/dashboard/StatsCards';
import PredictiveInsights from '@/components/dashboard/AIChatPanel';
import LineChart from '@/components/charts/LineChart';
import BarChart from '@/components/charts/BarChart';
import AreaChart from '@/components/charts/AreaChart';
import PieChartComponent from '@/components/charts/PieChart';
import NotificationsWidget from '@/components/dashboard/NotificationsWidget';
import ActivityFeedWidget from '@/components/dashboard/ActivityFeedWidget';
import SystemHealthWidget from '@/components/dashboard/SystemHealthWidget';
import QuickActionsWidget from '@/components/dashboard/QuickActionsWidget';
import CalendarWidget from '@/components/dashboard/CalendarWidget';
import { useThemeStore } from '@/store/themeStore';

export default function DashboardPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const { dashboardWidgets, density, fontSize } = useThemeStore();

  useEffect(() => {
    setIsLoaded(true);
    // Apply theme on mount
    const { applyTheme } = require('@/store/themeStore');
    applyTheme();
  }, []);

  // Performance optimization: Memoize widget visibility
  const widgetVisibility = useMemo(() => ({
    stats: dashboardWidgets.includes('stats'),
    charts: dashboardWidgets.includes('charts'),
    activity: dashboardWidgets.includes('activity'),
    notifications: dashboardWidgets.includes('notifications'),
    'quick-actions': dashboardWidgets.includes('quick-actions'),
    'system-health': dashboardWidgets.includes('system-health'),
    calendar: dashboardWidgets.includes('calendar'),
  }), [dashboardWidgets]);

  // Responsive grid classes based on density
  const getGridClasses = () => {
    const baseClasses = 'grid gap-4 sm:gap-6 lg:gap-8';
    switch (density) {
      case 'compact':
        return `${baseClasses} grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4`;
      case 'spacious':
        return `${baseClasses} grid-cols-1 lg:grid-cols-2 xl:grid-cols-3`;
      default: // comfortable
        return `${baseClasses} grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4`;
    }
  };

  // Font size classes
  const getFontSizeClass = () => {
    switch (fontSize) {
      case 'small':
        return 'text-sm';
      case 'large':
        return 'text-lg';
      default:
        return 'text-base';
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center" role="status" aria-label="Loading dashboard">
        <motion.div
          animate={{
            rotate: 360,
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full"
          aria-hidden="true"
        />
        <span className="sr-only">Loading dashboard...</span>
      </div>
    );
  }

  return (
    <div className={`space-y-6 lg:space-y-8 ${getFontSizeClass()}`}>
      {/* Skip to main content link for accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-lg z-50"
      >
        Skip to main content
      </a>

      {/* Page Header */}
      <header className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
              Dashboard Overview
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mt-2 text-sm lg:text-base">
              Welcome back! Here&apos;s what&apos;s happening with your AI systems today.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" aria-hidden="true"></div>
              <span>All Systems Operational</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 lg:px-6 py-2 lg:py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-colors duration-200 flex items-center gap-2 text-sm lg:text-base"
              aria-label="Open quick actions menu"
            >
              <Rocket className="w-4 h-4" aria-hidden="true" />
              Quick Actions
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="main-content" className={getGridClasses()}>
        {/* Stats Cards - Always visible */}
        {widgetVisibility.stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`${density === 'compact' ? 'col-span-1' : 'col-span-1 lg:col-span-2 xl:col-span-3 2xl:col-span-4'}`}
          >
            <StatsCards />
          </motion.div>
        )}

        {/* Analytics Charts */}
        {widgetVisibility.charts && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className={`${density === 'compact' ? 'col-span-1' : 'col-span-1 lg:col-span-2 xl:col-span-2 2xl:col-span-3'}`}
          >
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-4 lg:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
                <div>
                  <h2 className="text-lg lg:text-xl font-semibold text-slate-900 dark:text-white">
                    Performance Analytics
                  </h2>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                    Real-time metrics and insights
                  </p>
                </div>

                <select
                  className="px-3 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg text-sm w-full sm:w-auto"
                  aria-label="Select time range for analytics"
                >
                  <option>Last 7 days</option>
                  <option>Last 30 days</option>
                  <option>Last 90 days</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6">
                <div className="space-y-4 lg:space-y-6">
                  <LineChart />
                  <BarChart />
                </div>
                <div className="space-y-4 lg:space-y-6">
                  <AreaChart />
                  <PieChartComponent />
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Activity Feed */}
        {widgetVisibility.activity && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="col-span-1"
          >
            <ActivityFeedWidget />
          </motion.div>
        )}

        {/* Notifications */}
        {widgetVisibility.notifications && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="col-span-1"
          >
            <NotificationsWidget />
          </motion.div>
        )}

        {/* Quick Actions */}
        {widgetVisibility['quick-actions'] && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="col-span-1"
          >
            <QuickActionsWidget />
          </motion.div>
        )}

        {/* System Health */}
        {widgetVisibility['system-health'] && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="col-span-1"
          >
            <SystemHealthWidget />
          </motion.div>
        )}

        {/* Calendar */}
        {widgetVisibility.calendar && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="col-span-1"
          >
            <CalendarWidget />
          </motion.div>
        )}

        {/* AI Insights - Always visible */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className={`${density === 'compact' ? 'col-span-1' : 'col-span-1 lg:col-span-2 xl:col-span-2 2xl:col-span-3'}`}
        >
          <PredictiveInsights />
        </motion.div>
      </main>
    </div>
  );
}