// components/dashboard/ProjectStatus.jsx
'use client';

import { useTheme } from '../../context/ThemeContext';

const projects = [
  { name: 'Website Redesign', progress: 75, color: 'bg-blue-500' },
  { name: 'Mobile App', progress: 45, color: 'bg-purple-500' },
  { name: 'Dashboard UI', progress: 90, color: 'bg-green-500' },
];

export default function ProjectStatus() {
  const { darkMode } = useTheme();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 transition-colors duration-200">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
        Project Status
      </h3>

      <div className="space-y-4">
        {projects.map((project, index) => (
          <div key={index}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                {project.name}
              </span>
              <span className="text-sm font-semibold text-gray-900 dark:text-white">
                {project.progress}%
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className={`h-full ${project.color} rounded-full transition-all duration-300`}
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
