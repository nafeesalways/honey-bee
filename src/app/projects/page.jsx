// app/projects/page.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, ChevronDown } from 'lucide-react';
import Sidebar from '../../../components/dashboard/Sidebar';
import Header from '../../../components/dashboard/Header';


export default function ProjectsPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);

  const projects = [
    {
      id: 1,
      name: 'Duralux | CRM Applications & Admin Dashboar',
      code: '#01',
      type: 'CRM Applications',
      description: 'In Progress',
      members: 261,
    },
    {
      id: 2,
      name: 'Admin Dashboard',
      code: '#02',
      type: 'A Centralized',
      description: 'In Progress',
      members: 4,
    },
    {
      id: 3,
      name: 'Widgets Applications',
      code: '#03',
      type: 'M Journey',
      description: 'In Progress',
      members: 14,
    },
    {
      id: 4,
      name: 'Dashboard Redesign',
      code: '#04',
      type: 'R Issue',
      description: 'Completed',
      members: 8,
    },
    {
      id: 5,
      name: 'Applications Debugging',
      code: '#05',
      type: 'V Admin',
      description: 'On Hold',
      members: 9,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 overflow-hidden">
      <Sidebar 
        collapsed={sidebarCollapsed} 
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header 
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Breadcrumb */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Projects</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              Home / Projects
            </p>
          </div>

          {/* Projects List */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  CRM DASHBOARD
                </h2>
                <Link
                  href="/projects/create"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Create Project
                </Link>
              </div>
            </div>

            {/* Project Items */}
            <div className="divide-y divide-gray-200 dark:divide-gray-700">
              {projects.map((project) => (
                <div key={project.id}>
                  <button
                    onClick={() => setExpandedProject(expandedProject === project.id ? null : project.id)}
                    className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                        {project.code}
                      </span>
                      <div className="text-left">
                        <p className="font-medium text-gray-900 dark:text-white">
                          {project.name}
                        </p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {project.type}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {project.members} members
                      </span>
                      <ChevronDown 
                        className={`w-5 h-5 text-gray-400 transition-transform ${
                          expandedProject === project.id ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {/* Expanded Content */}
                  {expandedProject === project.id && (
                    <div className="px-6 py-4 bg-gray-50 dark:bg-gray-700/30 border-t border-gray-200 dark:border-gray-700">
                      <div className="space-y-2">
                        <Link
                          href={`/projects/${project.id}`}
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          View Project Details
                        </Link>
                        <Link
                          href={`/projects/${project.id}/edit`}
                          className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          Edit Project
                        </Link>
                        <button className="w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-white dark:hover:bg-gray-700 rounded-lg transition-colors">
                          Delete Project
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Explore More */}
            <div className="p-6 border-t border-gray-200 dark:border-gray-700">
              <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium">
                Explore More Projects
              </button>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Start Date
                </label>
                <input
                  type="date"
                  className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
