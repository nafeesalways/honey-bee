// components/dashboard/MetricsCharts.jsx
'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const generateData = () => {
  return Array.from({ length: 20 }, () => ({
    value: Math.floor(Math.random() * 100) + 20,
  }));
};

const metrics = [
  {
    id: 1,
    title: 'Leads Completed',
    value: '22/35',
    subtitle: 'Last week',
    change: '+25% users',
    isPositive: true,
    color: '#3b82f6',
    data: generateData(),
  },
  {
    id: 2,
    title: 'New Leads',
    value: '5/20',
    subtitle: 'Last week',
    change: '-8% users',
    isPositive: false,
    color: '#10b981',
    data: generateData(),
  },
  {
    id: 3,
    title: 'Deals Closed',
    value: '20/30',
    subtitle: 'Last week',
    change: '+12% users',
    isPositive: true,
    color: '#f43f5e',
    data: generateData(),
  },
];

export default function MetricsCharts() {
  const { darkMode } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 h-48 animate-pulse">
            <div className="h-full bg-gray-200 dark:bg-gray-700 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {metrics.map((metric) => (
        <div
          key={metric.id}
          className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-colors duration-200"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-2 h-2 rounded-full bg-gray-400 dark:bg-gray-500"></div>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {metric.title}
                </p>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                {metric.value}
              </h3>
            </div>
          </div>

          <div className="mb-4">
            <ResponsiveContainer width="100%" height={80}>
              <LineChart data={metric.data}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={metric.color}
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 dark:text-gray-400">
              {metric.subtitle}
            </span>
            <div className="flex items-center gap-1">
              {metric.isPositive ? (
                <TrendingUp className="w-4 h-4 text-green-500" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500" />
              )}
              <span
                className={`font-medium ${
                  metric.isPositive ? 'text-green-500' : 'text-red-500'
                }`}
              >
                {metric.change}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
