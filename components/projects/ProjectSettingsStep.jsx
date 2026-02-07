// components/projects/ProjectSettingsStep.jsx
'use client';

export default function ProjectSettingsStep({ formData, updateFormData }) {
  const visibleTabs = [
    { id: 'tasks', label: 'Tasks' },
    { id: 'timesheets', label: 'Timesheets' },
    { id: 'milestones', label: 'Milestones' },
    { id: 'files', label: 'Files' },
    { id: 'discussions', label: 'Discussions' },
    { id: 'ganttchart', label: 'GanttChart' },
    { id: 'tickets', label: 'Tickets' },
    { id: 'contracts', label: 'Contracts' },
    { id: 'proposals', label: 'Proposals' },
    { id: 'estimates', label: 'Estimates' },
    { id: 'invoices', label: 'Invoices' },
    { id: 'subscriptions', label: 'Subscriptions' },
    { id: 'expenses', label: 'Expenses' },
    { id: 'activity', label: 'Activity' },
  ];

  const projectControls = [
    { id: 'view_tasks', label: 'Allow customer to view tasks' },
    { id: 'create_tasks', label: 'Allow customer to create tasks' },
    { id: 'edit_tasks', label: 'Allow customer to edit tasks' },
    { id: 'comment_tasks', label: 'Allow customer to comment on project tasks' },
    { id: 'view_attachments', label: 'Allow customer to view task attachments' },
    { id: 'view_checklist', label: 'Allow customer to view task checklist items' },
    { id: 'upload_attachments', label: 'Allow customer to upload attachments on tasks' },
    { id: 'view_logged_time', label: 'Allow customer to view task total logged time' },
    { id: 'upload_files', label: 'Allow customer to upload files' },
    { id: 'open_discussions', label: 'Allow customer to open discussions' },
    { id: 'view_milestones', label: 'Allow customer to view milestones' },
    { id: 'view_timesheets', label: 'Allow customer to view timesheets' },
    { id: 'view_activity', label: 'Allow customer to view activity log' },
    { id: 'view_members', label: 'Allow customer to view team members' },
    { id: 'hide_tasks', label: 'Hide project tasks on main tasks table (admin area)' },
  ];

  const toggleTab = (tabId) => {
    const currentTabs = formData.visibleTabs || [];
    if (currentTabs.includes(tabId)) {
      updateFormData('visibleTabs', currentTabs.filter(id => id !== tabId));
    } else {
      updateFormData('visibleTabs', [...currentTabs, tabId]);
    }
  };

  const toggleControl = (controlId) => {
    updateFormData(controlId, !formData[controlId]);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Project settings
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        Settings for your project features here
      </p>

      {/* Send Contacts Notifications */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Send contacts notifications
        </label>
        <select
          value={formData.contactNotifications || 'all'}
          onChange={(e) => updateFormData('contactNotifications', e.target.value)}
          className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
        >
          <option value="all">All contact with notification</option>
          <option value="admin">Admin only</option>
          <option value="none">None</option>
        </select>
      </div>

      {/* Visible Tabs */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Visible tabs for your project
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {visibleTabs.map((tab) => (
            <label key={tab.id} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={(formData.visibleTabs || []).includes(tab.id)}
                onChange={() => toggleTab(tab.id)}
                className="w-4 h-4 text-blue-600 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {tab.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Project Control */}
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Project control
        </label>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Project control for your project
        </p>
        <div className="space-y-3">
          {projectControls.map((control) => (
            <label key={control.id} className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData[control.id] || false}
                onChange={() => toggleControl(control.id)}
                className="w-4 h-4 text-blue-600 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {control.label}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
