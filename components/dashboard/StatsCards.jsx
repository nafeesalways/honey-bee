// components/dashboard/StatsCards.jsx
'use client';

import { TrendingUp, TrendingDown, DollarSign, Users, Activity, ShoppingCart, MoreVertical } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';


const stats = [
  {
    id: 1,
    icon: DollarSign,
    bgColor: 'bg-gray-100 dark:bg-gray-700',
    iconColor: 'text-gray-600 dark:text-gray-300',
    title: '45/76',
    subtitle: 'Invoices Awaiting Payment',
    label: 'Invoices Awaiting Payment',
    amount: '$5,569',
    percentage: '68%',
    trend: 'up',
    progressColor: 'bg-blue-500',
  },
  {
    id: 2,
    icon: Activity,
    bgColor: 'bg-gray-100 dark:bg-gray-700',
    iconColor: 'text-gray-600 dark:text-gray-300',
    title: '48/86',
    subtitle: 'Converted Leads',
    label: 'Converted Leads',
    amount: '52 Completed',
    percentage: '63%',
    trend: 'up',
    progressColor: 'bg-yellow-500',
  },
  {
    id: 3,
    icon: ShoppingCart,
    bgColor: 'bg-gray-100 dark:bg-gray-700',
    iconColor: 'text-gray-600 dark:text-gray-300',
    title: '16/20',
    subtitle: 'Projects In Progress',
    label: 'Projects In Progress',
    amount: '16 Completed',
    percentage: '78%',
    trend: 'up',
    progressColor: 'bg-green-500',
  },
  {
    id: 4,
    icon: TrendingUp,
    bgColor: 'bg-gray-100 dark:bg-gray-700',
    iconColor: 'text-gray-600 dark:text-gray-300',
    title: '46.59%',
    subtitle: 'Conversion Rate',
    label: 'Conversion Rate',
    amount: '$2,254',
    percentage: '46%',
    trend: 'down',
    progressColor: 'bg-red-500',
  },
];

export default function StatsCards() {
  const { darkMode } = useTheme();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-4 lg:mb-6">
      {stats.map((stat) => (
        <div
          key={stat.id}
          className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-all duration-200 hover:shadow-lg"
        >
          <div className="flex items-start justify-between mb-4">
            <div className={`w-12 h-12 ${stat.bgColor} rounded-lg flex items-center justify-center transition-colors duration-200`}>
              <stat.icon className={`w-6 h-6 ${stat.iconColor}`} />
            </div>
            <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
              <MoreVertical className="w-5 h-5 text-gray-400 dark:text-gray-500" />
            </button>
          </div>

          <div className="mb-4">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              {stat.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {stat.subtitle}
            </p>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600 dark:text-gray-400">{stat.label}</span>
              <span className="font-semibold text-gray-900 dark:text-white">
                {stat.amount} <span className="text-gray-500 dark:text-gray-400">({stat.percentage})</span>
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 overflow-hidden">
              <div
                className={`h-full ${stat.progressColor} rounded-full transition-all duration-300`}
                style={{ width: stat.percentage }}
              ></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
