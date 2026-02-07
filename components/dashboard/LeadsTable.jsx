// components/dashboard/LeadsOverview.jsx
'use client';

import { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const data = [
  { name: 'New Leads', value: 35, color: '#3b82f6' },
  { name: 'Working Leads', value: 25, color: '#8b5cf6' },
  { name: 'Qualified Leads', value: 20, color: '#06b6d4' },
  { name: 'Unqualified Leads', value: 15, color: '#10b981' },
  { name: 'Follow Up', value: 10, color: '#f59e0b' },
  { name: 'Lost Leads', value: 8, color: '#ef4444' },
];

export default function LeadsTable() {
  const { darkMode } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 h-[350px] animate-pulse">
        <div className="h-full bg-gray-200 dark:bg-gray-700 rounded"></div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-colors duration-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
          Leads Overview
        </h3>
        <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
          View All
        </button>
      </div>

      <div className="flex items-center gap-6">
        <div className="w-48 h-48 flex-shrink-0">
          {mounted && (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="flex-1 grid grid-cols-2 gap-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              ></div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-600 dark:text-gray-400 truncate">
                  {item.name}
                </p>
                <p className="text-sm font-semibold text-gray-800 dark:text-white">
                  {item.value}%
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
