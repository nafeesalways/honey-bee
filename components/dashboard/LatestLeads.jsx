// components/dashboard/LatestLeads.jsx
'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, MoreVertical } from 'lucide-react';
import Image from 'next/image';

const leadsData = [
  {
    id: 1,
    name: 'Archie Cantones',
    email: 'arcie.tones@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=1',
    proposal: 'Sent',
    date: '11/06/2023 10:53',
    status: 'Completed',
    statusColor: 'text-green-500 bg-green-500/10',
  },
  {
    id: 2,
    name: 'Holmes Cherryman',
    email: 'golms.chan@gmail.com',
    avatar: null,
    avatarBg: 'bg-green-500',
    initials: 'H',
    proposal: 'New',
    date: '11/06/2023 10:53',
    status: 'In Progress',
    statusColor: 'text-blue-500 bg-blue-500/10',
  },
  {
    id: 3,
    name: 'Melanie Harwey',
    email: 'lanie.may@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=2',
    proposal: 'Sent',
    date: '11/06/2023 10:53',
    status: 'Completed',
    statusColor: 'text-green-500 bg-green-500/10',
  },
  {
    id: 4,
    name: 'Kenneth Hune',
    email: 'nneth.une@gmail.com',
    avatar: null,
    avatarBg: 'bg-orange-500',
    initials: 'K',
    proposal: 'Returning',
    date: '11/06/2023 10:53',
    status: 'Not Interested',
    statusColor: 'text-orange-500 bg-orange-500/10',
  },
  {
    id: 5,
    name: 'Valentine Maton',
    email: 'alentine.aton@gmail.com',
    avatar: 'https://i.pravatar.cc/150?img=3',
    proposal: 'Sent',
    date: '11/06/2023 10:53',
    status: 'Completed',
    statusColor: 'text-green-500 bg-green-500/10',
  },
];

export default function LatestLeads() {
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 9;

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow transition-colors duration-200">
      {/* Header */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Latest Leads
        </h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                Users
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                Proposal
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {leadsData.map((lead) => (
              <tr
                key={lead.id}
                className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                {/* User */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    {lead.avatar ? (
                      <Image
                        src={lead.avatar}
                        height={100}
                        width={100}
                        alt={lead.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div
                        className={`w-10 h-10 rounded-full ${lead.avatarBg} flex items-center justify-center text-white font-semibold`}
                      >
                        {lead.initials}
                      </div>
                    )}
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {lead.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {lead.email}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Proposal */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-700 dark:text-gray-300">
                    {lead.proposal}
                  </span>
                </td>

                {/* Date */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {lead.date}
                  </span>
                </td>

                {/* Status */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${lead.statusColor}`}
                  >
                    {lead.status}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <button className="p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition-colors">
                    <MoreVertical className="w-5 h-5 text-gray-400 dark:text-gray-500" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-center gap-2">
          {/* Previous */}
          <button
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          {/* Page 1 */}
          <button
            onClick={() => goToPage(1)}
            className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 1
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            1
          </button>

          {/* Page 2 */}
          <button
            onClick={() => goToPage(2)}
            className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 2
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            2
          </button>

          {/* Dots */}
          <span className="text-gray-500 dark:text-gray-400">...</span>

          {/* Page 8 */}
          <button
            onClick={() => goToPage(8)}
            className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 8
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            8
          </button>

          {/* Page 9 */}
          <button
            onClick={() => goToPage(9)}
            className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
              currentPage === 9
                ? 'bg-blue-600 text-white'
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            9
          </button>

          {/* Next */}
          <button
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  );
}
