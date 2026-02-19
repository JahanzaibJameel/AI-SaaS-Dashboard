'use client';

import {
  BarChart as RechartsBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { useDashboardStore } from '@/store/dashboardStore';

export default function BarChart() {
  const { revenueData } = useDashboardStore();

  const colors = [
    '#3B82F6', // Blue
    '#10B981', // Green
    '#8B5CF6', // Purple
    '#F59E0B', // Amber
    '#EF4444', // Red
    '#EC4899', // Pink
  ];

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-900 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700">
          <p className="font-semibold">{label}</p>
          <p className="text-sm text-blue-600">
            Revenue: ${payload[0].value.toLocaleString()}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">Monthly Revenue</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Total revenue by month
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-sm">Revenue</span>
          </div>
        </div>
      </div>
      
      <ResponsiveContainer width="100%" height={300} minWidth={300} minHeight={200}>
        <RechartsBarChart data={revenueData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
          <XAxis
            dataKey="month"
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
            tickFormatter={(value) => `$${value.toLocaleString()}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="revenue"
            radius={[8, 8, 0, 0]}
            barSize={40}
          >
            {revenueData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={colors[index % colors.length]}
              />
            ))}
          </Bar>
        </RechartsBarChart>
      </ResponsiveContainer>
      
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {revenueData.map((item, index) => (
          <div key={item.month} className="text-center">
            <div className="flex items-center justify-center space-x-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors[index % colors.length] }}
              />
              <span className="text-sm font-medium">{item.month}</span>
            </div>
            <p className="text-lg font-bold mt-1">${item.revenue.toLocaleString()}</p>
            <p className="text-xs text-gray-500">
              {index > 0 && revenueData[index - 1] ? (
                <span className={item.revenue > revenueData[index - 1].revenue ? 'text-green-600' : 'text-red-600'}>
                  {item.revenue > revenueData[index - 1].revenue ? '↗' : '↘'} 
                  {Math.abs(
                    ((item.revenue - revenueData[index - 1].revenue) / revenueData[index - 1].revenue) * 100
                  ).toFixed(1)}%
                </span>
              ) : '—'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}