'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Bot,
  FileText,
  Settings,
  Upload,
  Download,
  MessageSquare,
  Clock,
  TrendingUp,
  Activity,
} from 'lucide-react';

export interface ActivityItem {
  id: string;
  type: 'user' | 'system' | 'ai' | 'file';
  action: string;
  description: string;
  timestamp: Date;
  user?: {
    name: string;
    avatar?: string;
  };
  metadata?: Record<string, any>;
}

interface ActivityFeedWidgetProps {
  className?: string;
}

const mockActivities: ActivityItem[] = [
  {
    id: '1',
    type: 'ai',
    action: 'Model Training Started',
    description: 'Initiated fine-tuning of GPT-4 model with custom dataset',
    timestamp: new Date(Date.now() - 1000 * 60 * 2), // 2 minutes ago
    user: { name: 'AI System' },
  },
  {
    id: '2',
    type: 'user',
    action: 'File Uploaded',
    description: 'Uploaded training_dataset.csv (2.3 MB)',
    timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
    user: { name: 'John Doe', avatar: '/avatars/john.jpg' },
  },
  {
    id: '3',
    type: 'system',
    action: 'API Rate Limit Updated',
    description: 'Monthly API limit increased to 1M tokens',
    timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
  },
  {
    id: '4',
    type: 'ai',
    action: 'Analysis Complete',
    description: 'Generated sentiment analysis report for 10,000 reviews',
    timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    user: { name: 'AI Assistant' },
  },
  {
    id: '5',
    type: 'user',
    action: 'Settings Updated',
    description: 'Modified notification preferences',
    timestamp: new Date(Date.now() - 1000 * 60 * 45), // 45 minutes ago
    user: { name: 'Jane Smith', avatar: '/avatars/jane.jpg' },
  },
  {
    id: '6',
    type: 'file',
    action: 'Report Downloaded',
    description: 'Downloaded monthly_usage_report.pdf',
    timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    user: { name: 'John Doe', avatar: '/avatars/john.jpg' },
  },
];

export default function ActivityFeedWidget({ className = '' }: ActivityFeedWidgetProps) {
  const [activities, setActivities] = useState<ActivityItem[]>(mockActivities);
  const [filter, setFilter] = useState<'all' | 'user' | 'system' | 'ai'>('all');

  const filteredActivities = activities.filter(activity =>
    filter === 'all' || activity.type === filter
  );

  const getIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'user':
        return <User className="w-4 h-4 text-blue-500" />;
      case 'system':
        return <Settings className="w-4 h-4 text-gray-500" />;
      case 'ai':
        return <Bot className="w-4 h-4 text-purple-500" />;
      case 'file':
        return <FileText className="w-4 h-4 text-green-500" />;
      default:
        return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getActionColor = (type: ActivityItem['type']) => {
    switch (type) {
      case 'user':
        return 'text-blue-600 dark:text-blue-400';
      case 'system':
        return 'text-gray-600 dark:text-gray-400';
      case 'ai':
        return 'text-purple-600 dark:text-purple-400';
      case 'file':
        return 'text-green-600 dark:text-green-400';
      default:
        return 'text-gray-600 dark:text-gray-400';
    }
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm ${className}`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Activity Feed</h3>
          </div>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'all' | 'user' | 'system' | 'ai')}
            className="text-sm border border-gray-300 dark:border-gray-600 rounded px-2 py-1 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          >
            <option value="all">All Activity</option>
            <option value="user">User Actions</option>
            <option value="ai">AI Actions</option>
            <option value="system">System</option>
          </select>
        </div>
      </div>

      <div className="max-h-96 overflow-y-auto">
        <AnimatePresence>
          {filteredActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.05 }}
              className="p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  {getIcon(activity.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <span className={`text-sm font-medium ${getActionColor(activity.type)}`}>
                          {activity.action}
                        </span>
                        {activity.user && (
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            by {activity.user.name}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                        {activity.description}
                      </p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Clock className="w-3 h-3 text-gray-400" />
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {formatTime(activity.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button className="w-full text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
          View All Activity →
        </button>
      </div>
    </div>
  );
}