'use client';

import { useState, useEffect } from 'react';
import {
  TrendingUp,
  TrendingDown,
  Users,
  Zap,
  Clock,
  DollarSign,
  BarChart3,
  ChevronRight,
} from 'lucide-react';
import { useDashboardStore } from '@/store/dashboardStore';
import { cn } from '@/lib/utils';
import Progress from '@/components/ui/Progress';

interface MetricCard {
  id: string;
  title: string;
  value: number;
  change: number;
  icon: React.ElementType;
  color: string;
  format?: (value: number) => string;
  data?: number[];
}

export default function MetricCharts() {
  const { totalUsers, totalRequests, activeSessions, revenue, simulateRealTimeUpdate } = useDashboardStore();
  const [selectedMetric, setSelectedMetric] = useState<string>('requests');
  const [timeRange, setTimeRange] = useState<'hour' | 'day' | 'week' | 'month'>('day');
  const [metrics, setMetrics] = useState<MetricCard[]>([]);

  const generateTimeSeries = (count: number, base: number, variance: number) => {
    return Array.from({ length: count }, (_, i) => {
      const randomFactor = 1 + (Math.random() - 0.5) * variance;
      return Math.round(base * randomFactor);
    });
  };

  useEffect(() => {
    const initialMetrics: MetricCard[] = [
      {
        id: 'users',
        title: 'Active Users',
        value: activeSessions,
        change: 5.2,
        icon: Users,
        color: 'bg-blue-500',
        format: (val) => val.toLocaleString(),
        data: generateTimeSeries(12, 300, 0.3),
      },
      {
        id: 'requests',
        title: 'Requests/Min',
        value: Math.round(totalRequests / 1440),
        change: 23.1,
        icon: Zap,
        color: 'bg-green-500',
        format: (val) => val.toLocaleString(),
        data: generateTimeSeries(12, 600, 0.4),
      },
      {
        id: 'latency',
        title: 'Avg Latency',
        value: 245,
        change: -12.5,
        icon: Clock,
        color: 'bg-purple-500',
        format: (val) => `${val}ms`,
        data: generateTimeSeries(12, 250, 0.2),
      },
      {
        id: 'revenue',
        title: 'Revenue/Hour',
        value: Math.round(revenue / 720),
        change: 18.7,
        icon: DollarSign,
        color: 'bg-orange-500',
        format: (val) => `$${val.toLocaleString()}`,
        data: generateTimeSeries(12, 60, 0.5),
      },
    ];
    setMetrics(initialMetrics);
  }, [activeSessions, totalRequests, revenue]);

  useEffect(() => {
    const interval = setInterval(() => {
      simulateRealTimeUpdate();
    }, 10000);

    return () => clearInterval(interval);
  }, [simulateRealTimeUpdate]);

  const getSparkline = (data: number[]) => {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min;
    
    return (
      <div className="flex items-end h-8 space-x-px">
        {data.map((value, index) => {
          const height = range > 0 ? ((value - min) / range) * 100 : 50;
          return (
            <div
              key={index}
              className="flex-1 bg-gradient-to-t from-gray-300 to-gray-200 dark:from-gray-600 dark:to-gray-700 rounded-t-sm"
              style={{ height: `${height}%` }}
            />
          );
        })}
      </div>
    );
  };

  if (metrics.length === 0) {
    return null;
  }

  const selected = metrics.find(m => m.id === selectedMetric) || metrics[0];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold">Performance Metrics</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Real-time system performance indicators
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
              {['hour', 'day', 'week', 'month'].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range as any)}
                  className={cn(
                    'px-3 py-1 rounded-md text-sm font-medium transition-colors capitalize',
                    timeRange === range
                      ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  )}
                >
                  {range}
                </button>
              ))}
            </div>
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <BarChart3 size={18} className="text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            const isSelected = selectedMetric === metric.id;
            
            return (
              <div
                key={metric.id}
                onClick={() => setSelectedMetric(metric.id)}
                className={cn(
                  'bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 border rounded-xl p-4 cursor-pointer transition-all hover:shadow-md',
                  isSelected
                    ? 'border-blue-500 ring-2 ring-blue-500/20'
                    : 'border-gray-200 dark:border-gray-700'
                )}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`${metric.color} p-2 rounded-lg`}>
                    <Icon className="text-white" size={20} />
                  </div>
                  <div className="text-right">
                    <span
                      className={cn(
                        'text-sm font-medium flex items-center',
                        metric.change >= 0 ? 'text-green-600' : 'text-red-600'
                      )}
                    >
                      {metric.change >= 0 ? (
                        <TrendingUp size={14} className="mr-1" />
                      ) : (
                        <TrendingDown size={14} className="mr-1" />
                      )}
                      {Math.abs(metric.change)}%
                    </span>
                    <span className="text-xs text-gray-500">vs last {timeRange}</span>
                  </div>
                </div>
                
                <div className="mb-3">
                  <p className="text-2xl font-bold">
                    {metric.format ? metric.format(metric.value) : metric.value.toLocaleString()}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">{metric.title}</p>
                </div>
                
                <div className="space-y-2">
                  {getSparkline(metric.data || [])}
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Low: {Math.min(...(metric.data || [0])).toLocaleString()}</span>
                    <span>High: {Math.max(...(metric.data || [0])).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Chart */}
        <div className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h4 className="font-semibold flex items-center">
                {selected.title} Trend
                <ChevronRight size={16} className="ml-2 text-gray-400" />
              </h4>
              <p className="text-sm text-gray-500">
                Real-time updates every 10 seconds
              </p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-2xl font-bold">
                  {selected.format ? selected.format(selected.value) : selected.value.toLocaleString()}
                </p>
                <p className="text-sm text-gray-500">Current value</p>
              </div>
            </div>
          </div>

          {/* Large Sparkline */}
          <div className="mb-6">
            <div className="h-32 relative">
              <div className="absolute inset-0 flex items-end">
                {selected.data?.map((value, index) => {
                  const values = selected.data || [];
                  const max = Math.max(...values);
                  const min = Math.min(...values);
                  const range = max - min;
                  const height = range > 0 ? ((value - min) / range) * 100 : 50;
                  const isPeak = value === max;
                  
                  return (
                    <div
                      key={index}
                      className="flex-1 flex flex-col items-center justify-end mx-0.5"
                    >
                      <div
                        className={cn(
                          'w-full rounded-t-lg transition-all',
                          isPeak
                            ? 'bg-gradient-to-t from-blue-500 to-blue-400'
                            : 'bg-gradient-to-t from-blue-400 to-blue-300'
                        )}
                        style={{ height: `${height}%` }}
                      />
                      <div className="text-xs text-gray-500 mt-2">
                        {index + 1}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mt-4">
              <span>Start</span>
              <span>Mid-point</span>
              <span>Now</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Average</span>
                <BarChart3 size={14} className="text-gray-400" />
              </div>
              <p className="text-xl font-semibold">
                {selected.format 
                  ? selected.format(Math.round((selected.data?.reduce((a, b) => a + b, 0) || 0) / (selected.data?.length || 1)))
                  : Math.round((selected.data?.reduce((a, b) => a + b, 0) || 0) / (selected.data?.length || 1)).toLocaleString()
                }
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Peak</span>
                <TrendingUp size={14} className="text-green-500" />
              </div>
              <p className="text-xl font-semibold">
                {selected.format
                  ? selected.format(Math.max(...(selected.data || [0])))
                  : Math.max(...(selected.data || [0])).toLocaleString()
                }
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Growth</span>
                <TrendingDown size={14} className="text-red-500" />
              </div>
              <p className="text-xl font-semibold">
                <span className={selected.change >= 0 ? 'text-green-600' : 'text-red-600'}>
                  {selected.change >= 0 ? '+' : ''}{selected.change}%
                </span>
              </p>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600">Volatility</span>
                <Zap size={14} className="text-yellow-500" />
              </div>
              <div className="space-y-2">
                <Progress value={35} max={100} variant="warning" />
                <p className="text-xs text-gray-500">Medium risk</p>
              </div>
            </div>
          </div>

          {/* Time Range Stats */}
          <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-medium">Period Performance</p>
                <p className="text-sm text-gray-500">
                  Data updates in real-time with {timeRange}ly aggregation
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button className="px-4 py-2 text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:opacity-90 transition-opacity">
                  Export Data
                </button>
                <button className="px-4 py-2 text-sm font-medium border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  View Details
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}