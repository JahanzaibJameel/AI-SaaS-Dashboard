'use client';

import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { useDashboardStore } from '@/store/dashboardStore';
import { useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function AreaChart() {
  const { usageData, selectedPeriod } = useDashboardStore();
  const [showTrend, setShowTrend] = useState(true);
  const [showAverage, setShowAverage] = useState(false);

  const averageRequests = usageData.reduce((sum, item) => sum + item.requests, 0) / usageData.length;

  const enhancedData = usageData.map((item, index) => ({
    ...item,
    trend: averageRequests + (index - usageData.length / 2) * 500,
    average: averageRequests,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 min-w-[200px]">
          <p className="font-semibold mb-2">{label}</p>
          <div className="space-y-2">
            {payload.map((entry: any) => (
              <div key={entry.dataKey} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: entry.color }}
                  />
                  <span className="text-sm capitalize">{entry.dataKey}</span>
                </div>
                <span className="font-semibold">{entry.value.toLocaleString()}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-between text-sm">
                <span>Change</span>
                <span className="text-green-600 font-semibold">+12.5%</span>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const gradientId = 'area-gradient';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 space-y-4 sm:space-y-0">
        <div>
          <h3 className="text-lg font-semibold">Usage Trends</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            API requests over {selectedPeriod}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setShowTrend(!showTrend)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                showTrend
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Trend Line
            </button>
            <button
              onClick={() => setShowAverage(!showAverage)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                showAverage
                  ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-white shadow'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
              }`}
            >
              Average
            </button>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-blue-300" />
              <span className="text-sm">Requests</span>
            </div>
            {showTrend && (
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-gradient-to-r from-green-500 to-green-300" />
                <span className="text-sm">Trend</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="h-[300px]">
        <ResponsiveContainer width="100%" height={300} minWidth={300} minHeight={200}>
          <RechartsAreaChart data={enhancedData}>
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.1} />
              </linearGradient>
              <linearGradient id="trend-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#374151"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              stroke="#9CA3AF"
              fontSize={12}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              stroke="#9CA3AF"
              fontSize={12}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => value.toLocaleString()}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Area
              type="monotone"
              dataKey="requests"
              stroke="#3B82F6"
              strokeWidth={2}
              fill={`url(#${gradientId})`}
              activeDot={{ r: 6, strokeWidth: 2, stroke: '#fff' }}
              animationDuration={1500}
              animationBegin={0}
            />
            {showTrend && (
              <Area
                type="monotone"
                dataKey="trend"
                stroke="#10B981"
                strokeWidth={2}
                strokeDasharray="5 5"
                fill="url(#trend-gradient)"
                fillOpacity={0.1}
                dot={false}
                activeDot={false}
              />
            )}
            {showAverage && (
              <Area
                type="monotone"
                dataKey="average"
                stroke="#F59E0B"
                strokeWidth={1}
                strokeDasharray="3 3"
                fill="none"
                dot={false}
                activeDot={false}
              />
            )}
          </RechartsAreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Total</span>
            <TrendingUp size={16} className="text-green-500" />
          </div>
          <p className="text-xl font-semibold">
            {usageData.reduce((sum, item) => sum + item.requests, 0).toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">Requests</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Avg/Day</span>
            <TrendingDown size={16} className="text-red-500" />
          </div>
          <p className="text-xl font-semibold">
            {Math.round(averageRequests).toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">Requests</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Peak</span>
            <TrendingUp size={16} className="text-green-500" />
          </div>
          <p className="text-xl font-semibold">
            {Math.max(...usageData.map(item => item.requests)).toLocaleString()}
          </p>
          <p className="text-xs text-gray-500 mt-1">Requests</p>
        </div>
        <div className="bg-gray-50 dark:bg-gray-900/50 rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Growth</span>
            <TrendingUp size={16} className="text-green-500" />
          </div>
          <p className="text-xl font-semibold text-green-600">+12.5%</p>
          <p className="text-xs text-gray-500 mt-1">vs last period</p>
        </div>
      </div>

      {/* Period Navigation */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-sm text-gray-600">Live updates every 5s</span>
        </div>
        <div className="flex space-x-2">
          <button className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">
            Export Data
          </button>
          <button className="px-3 py-1 text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400">
            View Details →
          </button>
        </div>
      </div>
    </div>
  );
}