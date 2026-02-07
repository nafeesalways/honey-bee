// components/projects/ProjectTargetStep.jsx
'use client';

import { Bold, Italic, Underline, List, AlignLeft, AlignCenter, AlignRight } from 'lucide-react';

export default function ProjectTargetStep({ formData, updateFormData }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Project target
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        If you need more info, please check <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">help center</a>
      </p>

      <div className="space-y-6">
        {/* Target Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Target title
          </label>
          <input
            type="text"
            value={formData.targetTitle || ''}
            onChange={(e) => updateFormData('targetTitle', e.target.value)}
            placeholder="First target title..."
            className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          />
        </div>

        {/* Target Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Target Description <span className="text-red-500">*</span>
          </label>
          
          {/* Toolbar */}
          <div className="flex items-center gap-1 p-2 bg-gray-50 dark:bg-gray-700/50 border border-gray-300 dark:border-gray-600 rounded-t-lg border-b-0">
            <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors">
              <Bold className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors">
              <Italic className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors">
              <Underline className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />
            <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors">
              <List className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            <div className="w-px h-6 bg-gray-300 dark:bg-gray-600 mx-1" />
            <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors">
              <AlignLeft className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors">
              <AlignCenter className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 hover:bg-gray-200 dark:hover:bg-gray-600 rounded transition-colors">
              <AlignRight className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
          
          {/* Text Area */}
          <textarea
            value={formData.targetDescription || ''}
            onChange={(e) => updateFormData('targetDescription', e.target.value)}
            rows={6}
            placeholder="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse luctus hendrerit nisi. Aliquam lorem odio, semper vitae convallis ac, congue eu libero..."
            className="w-full px-4 py-3 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-b-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
          />
        </div>

        {/* Release Date */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Release Date <span className="text-red-500">*</span>
          </label>
          <input
            type="date"
            value={formData.targetReleaseDate || ''}
            onChange={(e) => updateFormData('targetReleaseDate', e.target.value)}
            className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          />
        </div>

        {/* Target Assigned */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Target assigned <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            value={formData.targetAssigned || ''}
            onChange={(e) => updateFormData('targetAssigned', e.target.value)}
            placeholder="arcie.tones@gmail.com"
            className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
          />
        </div>

        {/* Project Tags */}
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Project tags <span className="text-red-500">*</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {['VIP', 'Tasks', 'Personal'].map((tag) => {
              const isSelected = (formData.projectTags || []).includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => {
                    const current = formData.projectTags || [];
                    if (isSelected) {
                      updateFormData('projectTags', current.filter(t => t !== tag));
                    } else {
                      updateFormData('projectTags', [...current, tag]);
                    }
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isSelected
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
