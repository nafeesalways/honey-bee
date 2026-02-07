// components/dashboard/UpcomingSchedule.jsx
'use client';

import { Calendar, Clock } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';


const schedules = [
  {
    id: 1,
    title: 'Team Meeting',
    time: '10:00 AM',
    date: 'Today',
    color: 'bg-blue-500'
  },
  {
    id: 2,
    title: 'Client Presentation',
    time: '2:30 PM',
    date: 'Today',
    color: 'bg-purple-500'
  },
  {
    id: 3,
    title: 'Project Review',
    time: '4:00 PM',
    date: 'Tomorrow',
    color: 'bg-green-500'
  },
];

export default function UpcomingSchedule() {
  const { darkMode } = useTheme();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-colors duration-200">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Upcoming Schedule
      </h3>

      <div className="space-y-4">
        {schedules.map((schedule) => (
          <div key={schedule.id} className="flex items-start gap-3">
            <div className={`w-1 h-16 ${schedule.color} rounded-full flex-shrink-0`}></div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">
                {schedule.title}
              </h4>
              <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>{schedule.time}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  <span>{schedule.date}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
