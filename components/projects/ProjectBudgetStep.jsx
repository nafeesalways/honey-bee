// components/projects/ProjectBudgetStep.jsx
'use client';

import { X } from 'lucide-react';

export default function ProjectBudgetStep({ formData, updateFormData }) {
  const budgetRanges = [
    { id: 'range1', label: 'Budget tire 1', range: '$100 - $999' },
    { id: 'range2', label: 'Budget tire 2', range: '$1,000 - $4,999' },
    { id: 'range3', label: 'Budget tire 3', range: '$4,999 - $9,999' },
    { id: 'range4', label: 'Budget tire 4', range: '$10,000+' },
  ];

  const budgetSpends = [
    {
      id: 'precise',
      icon: '💰',
      title: 'Precise Usage',
      description: 'Withdraw money to your bank account per transaction under $50,000 budget',
    },
    {
      id: 'extreme',
      icon: '⚡',
      title: 'Extreme Usage',
      description: 'Withdraw money to your bank account per transaction under $50,000 budget',
    },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Project budgets
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        If you need more info, please check <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">help center</a>
      </p>

      {/* Error Alert */}
      <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
        <div className="flex-shrink-0">
          <div className="w-5 h-5 rounded-full bg-red-200 dark:bg-red-800 flex items-center justify-center">
            <span className="text-red-600 dark:text-red-400 text-xs">!</span>
          </div>
        </div>
        <p className="text-sm text-red-600 dark:text-red-400">
          This field is required
        </p>
      </div>

      {/* Budget Ranges */}
      <div className="mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {budgetRanges.map((budget) => (
            <button
              key={budget.id}
              onClick={() => updateFormData('budgetRange', budget.id)}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                formData.budgetRange === budget.id
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <h4 className="font-medium text-gray-900 dark:text-white mb-1">
                {budget.label}
              </h4>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {budget.range}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Budget Spend */}
      <div>
        <h4 className="text-base font-semibold text-gray-900 dark:text-white mb-2">
          Budgets spend
        </h4>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          If you need more info, please check FAQ's
        </p>

        {/* Error Alert */}
        <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-start gap-3">
          <div className="flex-shrink-0">
            <div className="w-5 h-5 rounded-full bg-red-200 dark:bg-red-800 flex items-center justify-center">
              <span className="text-red-600 dark:text-red-400 text-xs">!</span>
            </div>
          </div>
          <p className="text-sm text-red-600 dark:text-red-400">
            This field is required
          </p>
        </div>

        <div className="space-y-4">
          {budgetSpends.map((spend) => (
            <button
              key={spend.id}
              onClick={() => updateFormData('budgetSpend', spend.id)}
              className={`w-full p-4 rounded-lg border text-left transition-all ${
                formData.budgetSpend === spend.id
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-2xl ${
                  formData.budgetSpend === spend.id
                    ? 'bg-blue-100 dark:bg-blue-900/40'
                    : 'bg-gray-100 dark:bg-gray-700'
                }`}>
                  {spend.icon}
                </div>
                <div className="flex-1">
                  <h5 className="font-semibold text-gray-900 dark:text-white mb-1">
                    {spend.title}
                  </h5>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {spend.description}
                  </p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Checkboxes */}
      <div className="mt-8 space-y-3">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.allowBudgetChanges || false}
            onChange={(e) => updateFormData('allowBudgetChanges', e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            Allow Changes In Budget
          </span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.budgetResetMonth || false}
            onChange={(e) => updateFormData('budgetResetMonth', e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            Budgets reset every month
          </span>
        </label>

        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.sendEmailAlert || false}
            onChange={(e) => updateFormData('sendEmailAlert', e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            Send email alerts if project is out of budget
          </span>
        </label>
      </div>
    </div>
  );
}
