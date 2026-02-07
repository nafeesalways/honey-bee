// components/projects/ProjectAssignedStep.jsx
'use client';

import { X } from 'lucide-react';

export default function ProjectAssignedStep({ formData, updateFormData }) {
  const teamMembers = [
    {
      id: 1,
      name: 'Archie Cantones',
      email: 'arcie.tones@gmail.com',
      role: 'Admin',
      avatar: 'https://i.pravatar.cc/150?img=1',
    },
    {
      id: 2,
      name: 'Holmes Cherryman',
      email: 'golms.chan@gmail.com',
      role: 'Guest',
      avatar: null,
      initials: 'H',
      bgColor: 'bg-red-500',
    },
    {
      id: 3,
      name: 'Melanie Harwey',
      email: 'lanie.may@gmail.com',
      role: 'Editor',
      avatar: 'https://i.pravatar.cc/150?img=2',
    },
    {
      id: 4,
      name: 'Kenneth Hune',
      email: 'nneth.une@gmail.com',
      role: 'Owner',
      avatar: null,
      initials: 'K',
      bgColor: 'bg-blue-500',
    },
    {
      id: 5,
      name: 'Valentine Maton',
      email: 'alentine.aton@gmail.com',
      role: 'Customer',
      avatar: 'https://i.pravatar.cc/150?img=3',
    },
    {
      id: 6,
      name: 'Bryan Walters',
      email: 'ryan.walters@gmail.com',
      role: 'Admin',
      avatar: 'https://i.pravatar.cc/150?img=4',
    },
  ];

  const toggleMember = (memberId) => {
    const currentMembers = formData.teamMembers || [];
    if (currentMembers.includes(memberId)) {
      updateFormData('teamMembers', currentMembers.filter(id => id !== memberId));
    } else {
      updateFormData('teamMembers', [...currentMembers, memberId]);
    }
  };

  const selectedMembers = teamMembers.filter(m => 
    (formData.teamMembers || []).includes(m.id)
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        Project Assigned
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
        If you need more info, please check <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">help center</a>
      </p>

      {/* Invite Team Members Input */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Invite Teammates
        </label>
        <input
          type="text"
          placeholder="Add project members by name or email..."
          className="w-full px-4 py-2.5 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
        />
      </div>

      {/* Team Members List */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Team Members
        </label>
        <div className="space-y-3">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
            >
              <div className="flex items-center gap-3">
                {member.avatar ? (
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className={`w-10 h-10 rounded-full ${member.bgColor} flex items-center justify-center text-white font-semibold`}>
                    {member.initials}
                  </div>
                )}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {member.name}
                  </p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {member.email}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  member.role === 'Admin' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                  member.role === 'Owner' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                  member.role === 'Editor' ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400' :
                  'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
                }`}>
                  {member.role}
                </span>
                <button
                  onClick={() => toggleMember(member.id)}
                  className={`p-1.5 rounded-lg transition-colors ${
                    (formData.teamMembers || []).includes(member.id)
                      ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {(formData.teamMembers || []).includes(member.id) ? '✓' : '+'}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Members */}
      {selectedMembers.length > 0 && (
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Selected Members ({selectedMembers.length})
          </label>
          <div className="flex flex-wrap gap-2">
            {selectedMembers.map((member) => (
              <div
                key={member.id}
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full"
              >
                <span className="text-sm font-medium">{member.name}</span>
                <button
                  onClick={() => toggleMember(member.id)}
                  className="hover:bg-blue-200 dark:hover:bg-blue-800 rounded-full p-0.5 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Checkbox */}
      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={formData.addingUsersByTeam || false}
            onChange={(e) => updateFormData('addingUsersByTeam', e.target.checked)}
            className="w-4 h-4 text-blue-600 bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 rounded focus:ring-blue-500"
          />
          <span className="text-sm text-gray-700 dark:text-gray-300">
            Adding Users by Team Members
          </span>
        </label>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 ml-7">
          If you need more info, please check <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline">budget planning</a>
        </p>
      </div>
    </div>
  );
}
