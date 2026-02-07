// components/dashboard/SalesActivity.jsx
'use client';

import { useEffect, useState } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';

const salesData = [
  { value: 20 },
  { value: 40 },
  { value: 30 },
  { value: 50 },
  { value: 35 },
  { value: 60 },
  { value: 45 },
  { value: 70 },
  { value: 50 },
  { value: 80 },
];

const activityList = [
  {
    icon: '🛍️',
    bgColor: 'bg-green-100 dark:bg-green-900',
    title: 'Shopify eCommerce Store',
    category: 'Electronics',
    price: '$1200',
    sold: '6 sold'
  },
  {
    icon: '📱',
    bgColor: 'bg-blue-100 dark:bg-blue-900',
    title: 'iOS Apps Development',
    category: 'Electronics',
    price: '$1450',
    sold: '3 sold'
  },
  {
    icon: '🎨',
    bgColor: 'bg-red-100 dark:bg-red-900',
    title: 'Figma Dashboard Design',
    category: 'Electronics',
    price: '$1250',
    sold: '3 sold'
  },
];

export default function SalesActivity() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const checkDarkMode = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    checkDarkMode();

    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow transition-colors duration-200 overflow-hidden">
      {/* Top Card with Wave Chart */}
      <div className="relative bg-gradient-to-br from-blue-600 to-blue-500 dark:from-blue-700 dark:to-blue-600 p-6">
        <div className="relative z-10 mb-4">
          <h2 className="text-3xl font-bold text-white mb-1">30,569</h2>
          <p className="text-blue-100 text-sm">Total Sales</p>
          
          <div className="absolute top-0 right-0 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
            <span className="text-white text-xs font-semibold">12%</span>
          </div>
        </div>

        {/* Wave Chart */}
        <div className="h-24 -mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ffffff" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#ffffff" 
                strokeWidth={2}
                fill="url(#salesGradient)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Activity List */}
      <div className="p-6">
        <div className="space-y-4">
          {activityList.map((item, index) => (
            <div key={index} className="flex items-center gap-4">
              {/* Icon */}
              <div className={`w-12 h-12 ${item.bgColor} rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200`}>
                <span className="text-2xl">{item.icon}</span>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {item.category}
                </p>
              </div>

              {/* Price & Sold */}
              <div className="text-right shrink-0">
                <p className="text-sm font-bold text-gray-900 dark:text-white">
                  {item.price}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {item.sold}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Full Details Button */}
        <button className="w-full mt-6 py-3 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          FULL DETAILS
        </button>
      </div>
    </div>
  );
}
