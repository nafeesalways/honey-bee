// components/dashboard/PaymentChart.jsx
'use client';

import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const data = [
  { month: 'Jan', value: 45, prev: 65 },
  { month: 'Feb', value: 52, prev: 75 },
  { month: 'Mar', value: 48, prev: 85 },
  { month: 'Apr', value: 65, prev: 45 },
  { month: 'May', value: 55, prev: 70 },
  { month: 'Jun', value: 70, prev: 50 },
  { month: 'Jul', value: 60, prev: 75 },
  { month: 'Aug', value: 75, prev: 85 },
  { month: 'Sep', value: 65, prev: 55 },
  { month: 'Oct', value: 80, prev: 65 },
  { month: 'Nov', value: 70, prev: 75 },
  { month: 'Dec', value: 85, prev: 60 },
];

export default function PaymentChart() {
  const { darkMode } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 h-[400px] animate-pulse">
        <div className="h-full bg-gray-200 dark:bg-gray-700 rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-colors duration-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            Payment Spend
          </h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Total Revenue Generated
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-xs border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors">
            Monthly
          </button>
          <button className="px-3 py-1.5 text-xs border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 transition-colors">
            Yearly
          </button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} barGap={4}>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke={darkMode ? '#374151' : '#e5e7eb'}
            vertical={false}
          />
          <XAxis 
            dataKey="month" 
            axisLine={false}
            tickLine={false}
            tick={{ 
              fontSize: 12, 
              fill: darkMode ? '#9ca3af' : '#6b7280' 
            }}
          />
          <YAxis 
            axisLine={false}
            tickLine={false}
            tick={{ 
              fontSize: 12, 
              fill: darkMode ? '#9ca3af' : '#6b7280' 
            }}
          />
          <Tooltip
            cursor={{ fill: darkMode ? 'rgba(55, 65, 81, 0.2)' : 'rgba(243, 244, 246, 0.8)' }}
            contentStyle={{
              backgroundColor: darkMode ? '#1f2937' : '#ffffff',
              border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}`,
              borderRadius: '8px',
              color: darkMode ? '#f9fafb' : '#111827',
            }}
            labelStyle={{
              color: darkMode ? '#f9fafb' : '#111827',
            }}
          />
          <Bar 
            dataKey="prev" 
            fill={darkMode ? '#4b5563' : '#e5e7eb'} 
            radius={[4, 4, 0, 0]}
          />
          <Bar 
            dataKey="value" 
            fill="#3b82f6" 
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
