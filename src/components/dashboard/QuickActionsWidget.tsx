'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Upload,
  Download,
  MessageSquare,
  BarChart3,
  Users,
  Settings,
  FileText,
  Zap,
  Bot,
  Search,
  Calendar,
  Mail,
} from 'lucide-react';

interface QuickAction {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  color: string;
  action: () => void;
  shortcut?: string;
}

interface QuickActionsWidgetProps {
  className?: string;
}

export default function QuickActionsWidget({ className = '' }: QuickActionsWidgetProps) {
  const [recentActions, setRecentActions] = useState<string[]>([]);

  const quickActions: QuickAction[] = [
    {
      id: 'new-chat',
      label: 'New Chat',
      description: 'Start a conversation with AI',
      icon: <MessageSquare className="w-5 h-5" />,
      color: 'bg-blue-500 hover:bg-blue-600',
      action: () => {
        console.log('Starting new chat...');
        addToRecent('new-chat');
      },
      shortcut: 'Ctrl+N',
    },
    {
      id: 'upload-file',
      label: 'Upload File',
      description: 'Import data or documents',
      icon: <Upload className="w-5 h-5" />,
      color: 'bg-green-500 hover:bg-green-600',
      action: () => {
        console.log('Opening file upload...');
        addToRecent('upload-file');
      },
      shortcut: 'Ctrl+U',
    },
    {
      id: 'generate-report',
      label: 'Generate Report',
      description: 'Create analytics report',
      icon: <BarChart3 className="w-5 h-5" />,
      color: 'bg-purple-500 hover:bg-purple-600',
      action: () => {
        console.log('Generating report...');
        addToRecent('generate-report');
      },
      shortcut: 'Ctrl+R',
    },
    {
      id: 'run-analysis',
      label: 'Run Analysis',
      description: 'Execute AI analysis',
      icon: <Bot className="w-5 h-5" />,
      color: 'bg-indigo-500 hover:bg-indigo-600',
      action: () => {
        console.log('Running analysis...');
        addToRecent('run-analysis');
      },
      shortcut: 'Ctrl+A',
    },
    {
      id: 'schedule-task',
      label: 'Schedule Task',
      description: 'Set up automated tasks',
      icon: <Calendar className="w-5 h-5" />,
      color: 'bg-orange-500 hover:bg-orange-600',
      action: () => {
        console.log('Opening scheduler...');
        addToRecent('schedule-task');
      },
      shortcut: 'Ctrl+S',
    },
    {
      id: 'invite-user',
      label: 'Invite User',
      description: 'Add team member',
      icon: <Users className="w-5 h-5" />,
      color: 'bg-teal-500 hover:bg-teal-600',
      action: () => {
        console.log('Opening invite dialog...');
        addToRecent('invite-user');
      },
      shortcut: 'Ctrl+I',
    },
  ];

  const addToRecent = (actionId: string) => {
    setRecentActions(prev => {
      const filtered = prev.filter(id => id !== actionId);
      return [actionId, ...filtered].slice(0, 3);
    });
  };

  const recentQuickActions = quickActions.filter(action =>
    recentActions.includes(action.id)
  );

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm ${className}`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-2">
          <Zap className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Quick Actions</h3>
        </div>
      </div>

      <div className="p-4">
        {/* Recent Actions */}
        {recentQuickActions.length > 0 && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Recent</h4>
            <div className="grid grid-cols-1 gap-2">
              {recentQuickActions.map((action) => (
                <motion.button
                  key={action.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={action.action}
                  className={`flex items-center space-x-3 p-3 rounded-lg text-white transition-colors ${action.color}`}
                >
                  {action.icon}
                  <div className="flex-1 text-left">
                    <div className="font-medium text-sm">{action.label}</div>
                    <div className="text-xs opacity-90">{action.description}</div>
                  </div>
                  {action.shortcut && (
                    <span className="text-xs opacity-75 bg-black/20 px-2 py-1 rounded">
                      {action.shortcut}
                    </span>
                  )}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* All Actions */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">All Actions</h4>
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action) => (
              <motion.button
                key={action.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={action.action}
                className={`flex flex-col items-center space-y-2 p-4 rounded-lg text-white transition-all ${action.color} group`}
              >
                <div className="group-hover:scale-110 transition-transform">
                  {action.icon}
                </div>
                <div className="text-center">
                  <div className="font-medium text-sm">{action.label}</div>
                  <div className="text-xs opacity-90 mt-1">{action.description}</div>
                  {action.shortcut && (
                    <div className="text-xs opacity-75 bg-black/20 px-2 py-0.5 rounded mt-1">
                      {action.shortcut}
                    </div>
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts Help */}
      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Press keyboard shortcuts for quick access
          </span>
          <button className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300">
            View All Shortcuts
          </button>
        </div>
      </div>
    </div>
  );
}