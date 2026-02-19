'use client';

import { useState } from 'react';
import {
  Clock,
  Zap,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  Filter,
  MoreVertical,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Activity {
  id: string;
  user: string;
  action: string;
  model: string;
  timestamp: Date;
  status: 'success' | 'error' | 'warning' | 'info';
  tokens: number;
  duration: number;
}

export default function RecentActivity() {
  const [filter, setFilter] = useState<'all' | 'success' | 'error' | 'warning'>('all');

  const activities: Activity[] = [
    {
      id: '1',
      user: 'john@example.com',
      action: 'Text Completion',
      model: 'GPT-4 Turbo',
      timestamp: new Date(Date.now() - 5 * 60000),
      status: 'success',
      tokens: 245,
      duration: 1.2,
    },
    {
      id: '2',
      user: 'jane@company.com',
      action: 'Image Generation',
      model: 'DALL-E 3',
      timestamp: new Date(Date.now() - 12 * 60000),
      status: 'success',
      tokens: 1024,
      duration: 3.5,
    },
    {
      id: '3',
      user: 'alex@startup.io',
      action: 'Code Generation',
      model: 'Claude 3',
      timestamp: new Date(Date.now() - 25 * 60000),
      status: 'error',
      tokens: 0,
      duration: 0,
    },
    {
      id: '4',
      user: 'sarah@tech.com',
      action: 'Data Analysis',
      model: 'Gemini Pro',
      timestamp: new Date(Date.now() - 45 * 60000),
      status: 'warning',
      tokens: 512,
      duration: 2.1,
    },
    {
      id: '5',
      user: 'mike@enterprise.co',
      action: 'Document Summarization',
      model: 'Custom Model',
      timestamp: new Date(Date.now() - 60 * 60000),
      status: 'success',
      tokens: 768,
      duration: 4.2,
    },
    {
      id: '6',
      user: 'lisa@ai.com',
      action: 'Translation',
      model: 'GPT-4 Turbo',
      timestamp: new Date(Date.now() - 85 * 60000),
      status: 'success',
      tokens: 128,
      duration: 0.8,
    },
  ];

  const filteredActivities = activities.filter(
    (activity) => filter === 'all' || activity.status === filter
  );

  const getStatusIcon = (status: Activity['status']) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case 'warning':
        return <AlertCircle className="w-4 h-4 text-yellow-500" />;
      default:
        return <CheckCircle className="w-4 h-4 text-blue-500" />;
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) {
      return `${diffMins}m ago`;
    } else if (diffHours < 24) {
      return `${diffHours}h ago`;
    } else {
      return `${diffDays}d ago`;
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold">Recent Activity</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Latest AI model requests and responses
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              {['all', 'success', 'error', 'warning'].map((filterType) => (
                <button
                  key={filterType}
                  onClick={() => setFilter(filterType as any)}
                  className={cn(
                    'px-3 py-1 rounded-md text-sm font-medium transition-colors',
                    filter === filterType
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  )}
                >
                  {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                </button>
              ))}
            </div>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <Filter size={20} />
            </button>
          </div>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                User
              </th>
              <th className="text-left py-3 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                Action
              </th>
              <th className="text-left py-3 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                Model
              </th>
              <th className="text-left py-3 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                Status
              </th>
              <th className="text-left py-3 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                Tokens
              </th>
              <th className="text-left py-3 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                Time
              </th>
              <th className="text-left py-3 px-6 text-sm font-medium text-gray-500 dark:text-gray-400">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {filteredActivities.map((activity) => (
              <tr
                key={activity.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
                    <div>
                      <p className="font-medium">{activity.user}</p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <p className="font-medium">{activity.action}</p>
                  <p className="text-sm text-gray-500">{activity.duration}s</p>
                </td>
                <td className="py-4 px-6">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400">
                    {activity.model}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(activity.status)}
                    <span
                      className={cn(
                        'capitalize',
                        activity.status === 'success' && 'text-green-600',
                        activity.status === 'error' && 'text-red-600',
                        activity.status === 'warning' && 'text-yellow-600'
                      )}
                    >
                      {activity.status}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-2">
                    <Zap size={16} className="text-yellow-500" />
                    <span className="font-medium">{activity.tokens.toLocaleString()}</span>
                    <span className="text-sm text-gray-500">tokens</span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center space-x-2">
                    <Clock size={16} className="text-gray-400" />
                    <span className="text-sm" suppressHydrationWarning>{formatTimeAgo(activity.timestamp)}</span>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-sm font-medium">Success Rate</span>
              <span className="text-sm text-green-600 font-bold">94.2%</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium">Avg Tokens</span>
              <span className="text-sm font-bold">612</span>
            </div>
          </div>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300">
            View All Activity →
          </button>
        </div>
      </div>
    </div>
  );
}