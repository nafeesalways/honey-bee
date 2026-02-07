// components/projects/ProjectTypeStep.jsx
'use client';

import { User, Users } from 'lucide-react';

export default function ProjectTypeStep({ formData, updateFormData }) {
  const projectTypes = [
    {
      id: 'personal',
      title: 'Personal Project',
      description: 'If you need more info, please check it out',
      icon: User,
    },
    {
      id: 'team',
      title: 'Team Project',
      description: 'Create corporate account to manage users',
      icon: Users,
    },
  ];

  const projectManages = [
    {
      id: 'everyone',
      title: 'Everyone',
      description: 'All users can see it, but guests can\'t access.',
    },
    {
      id: 'only_admins',
      title: 'Only Admin\'s',
      description: 'Only admin\'s can manage everything',
    },
    {
      id: 'specific_people',
      title: 'Only to Specific People',
      description: 'Only some specific people can see it',
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      {/* Project Type */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Project type
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Select project type first
        </p>
        
        {/* Error Message */}
        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-600 dark:text-red-400">
            ⚠ This field is required
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projectTypes.map((type) => (
            <button
              key={type.id}
              onClick={() => updateFormData('projectType', type.id)}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                formData.projectType === type.id
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  formData.projectType === type.id
                    ? 'bg-blue-100 dark:bg-blue-900/40'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}>
                  <type.icon className={`w-5 h-5 ${
                    formData.projectType === type.id
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-400'
                  }`} />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {type.title}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {type.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Project Manage */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          Project manage
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Who can manage projects
        </p>

        {/* Error Message */}
        <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
          <p className="text-sm text-red-600 dark:text-red-400">
            ⚠ This field is required
          </p>
        </div>

        <div className="space-y-3">
          {projectManages.map((manage) => (
            <button
              key={manage.id}
              onClick={() => updateFormData('projectManage', manage.id)}
              className={`w-full p-4 rounded-lg border text-left transition-all ${
                formData.projectManage === manage.id
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center ${
                  formData.projectManage === manage.id
                    ? 'border-blue-600 bg-blue-600'
                    : 'border-gray-300 dark:border-gray-600'
                }`}>
                  {formData.projectManage === manage.id && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                    {manage.title}
                  </h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {manage.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
