// components/dashboard/TeamProgress.jsx
'use client';

import { useTheme } from "../../context/ThemeContext";



const members = [
  { name: 'John Doe', role: 'Developer', progress: 85, avatar: 'JD' },
  { name: 'Jane Smith', role: 'Designer', progress: 70, avatar: 'JS' },
  { name: 'Mike Johnson', role: 'Manager', progress: 95, avatar: 'MJ' },
];

export default function TeamProgress() {
  const { darkMode } = useTheme();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-colors duration-200">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Team Progress
      </h3>

      <div className="space-y-4">
        {members.map((member, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
              {member.avatar}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {member.name}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{member.role}</p>
            </div>
            <div className="text-sm font-semibold text-gray-900 dark:text-white">
              {member.progress}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
