'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Server,
  Cpu,
  HardDrive,
  Wifi,
  Zap,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Clock,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

interface SystemMetric {
  id: string;
  name: string;
  value: number;
  unit: string;
  status: 'healthy' | 'warning' | 'critical';
  trend: 'up' | 'down' | 'stable';
  threshold: {
    warning: number;
    critical: number;
  };
}

interface SystemHealthWidgetProps {
  className?: string;
}

const mockMetrics: SystemMetric[] = [
  {
    id: 'cpu',
    name: 'CPU Usage',
    value: 45,
    unit: '%',
    status: 'healthy',
    trend: 'stable',
    threshold: { warning: 70, critical: 90 },
  },
  {
    id: 'memory',
    name: 'Memory Usage',
    value: 68,
    unit: '%',
    status: 'warning',
    trend: 'up',
    threshold: { warning: 75, critical: 90 },
  },
  {
    id: 'disk',
    name: 'Disk Usage',
    value: 82,
    unit: '%',
    status: 'warning',
    trend: 'up',
    threshold: { warning: 80, critical: 95 },
  },
  {
    id: 'network',
    name: 'Network Latency',
    value: 23,
    unit: 'ms',
    status: 'healthy',
    trend: 'down',
    threshold: { warning: 100, critical: 200 },
  },
  {
    id: 'uptime',
    name: 'Uptime',
    value: 99.9,
    unit: '%',
    status: 'healthy',
    trend: 'stable',
    threshold: { warning: 99, critical: 95 },
  },
  {
    id: 'requests',
    name: 'Request Rate',
    value: 1250,
    unit: '/min',
    status: 'healthy',
    trend: 'up',
    threshold: { warning: 2000, critical: 3000 },
  },
];

export default function SystemHealthWidget({ className = '' }: SystemHealthWidgetProps) {
  const [metrics, setMetrics] = useState<SystemMetric[]>(mockMetrics);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(metric => ({
        ...metric,
        value: Math.max(0, Math.min(100, metric.value + (Math.random() - 0.5) * 10)),
        trend: Math.random() > 0.7 ? (Math.random() > 0.5 ? 'up' : 'down') : metric.trend,
      })));
      setLastUpdate(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = (status: SystemMetric['status']) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case 'critical':
        return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: SystemMetric['status']) => {
    switch (status) {
      case 'healthy':
        return 'text-green-600 dark:text-green-400';
      case 'warning':
        return 'text-yellow-600 dark:text-yellow-400';
      case 'critical':
        return 'text-red-600 dark:text-red-400';
    }
  };

  const getTrendIcon = (trend: SystemMetric['trend']) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-3 h-3 text-red-500" />;
      case 'down':
        return <TrendingDown className="w-3 h-3 text-green-500" />;
      case 'stable':
        return <div className="w-3 h-0.5 bg-gray-400 rounded" />;
    }
  };

  const getProgressColor = (status: SystemMetric['status']) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-500';
      case 'warning':
        return 'bg-yellow-500';
      case 'critical':
        return 'bg-red-500';
    }
  };

  const overallHealth = metrics.every(m => m.status === 'healthy') ? 'healthy' :
                       metrics.some(m => m.status === 'critical') ? 'critical' : 'warning';

  const criticalCount = metrics.filter(m => m.status === 'critical').length;
  const warningCount = metrics.filter(m => m.status === 'warning').length;

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm ${className}`}>
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Server className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            <h3 className="font-semibold text-gray-900 dark:text-white">System Health</h3>
            {getStatusIcon(overallHealth)}
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
            <Clock className="w-3 h-3" />
            <span>Updated {lastUpdate.toLocaleTimeString()}</span>
          </div>
        </div>

        {/* Overall Status */}
        <div className="mt-3 flex items-center space-x-4">
          <div className={`flex items-center space-x-1 ${getStatusColor(overallHealth)}`}>
            {getStatusIcon(overallHealth)}
            <span className="text-sm font-medium capitalize">{overallHealth}</span>
          </div>
          {warningCount > 0 && (
            <span className="text-xs text-yellow-600 dark:text-yellow-400">
              {warningCount} warning{warningCount !== 1 ? 's' : ''}
            </span>
          )}
          {criticalCount > 0 && (
            <span className="text-xs text-red-600 dark:text-red-400">
              {criticalCount} critical
            </span>
          )}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {metrics.map((metric) => (
          <motion.div
            key={metric.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-900 dark:text-white">
                  {metric.name}
                </span>
                {getStatusIcon(metric.status)}
              </div>
              <div className="flex items-center space-x-2">
                {getTrendIcon(metric.trend)}
                <span className={`text-sm font-semibold ${getStatusColor(metric.status)}`}>
                  {metric.value}{metric.unit}
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <motion.div
                  className={`h-2 rounded-full ${getProgressColor(metric.status)}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (metric.value / metric.threshold.critical) * 100)}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-gray-500 dark:text-gray-400">0</span>
                <span className="text-xs text-yellow-500">Warning: {metric.threshold.warning}{metric.unit}</span>
                <span className="text-xs text-red-500">Critical: {metric.threshold.critical}{metric.unit}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="p-4 border-t border-gray-200 dark:border-gray-700">
        <button className="w-full text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
          View Detailed Metrics →
        </button>
      </div>
    </div>
  );
}