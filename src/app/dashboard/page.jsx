// app/dashboard/page.jsx
'use client';

import { useEffect, useState } from 'react';

import Header from '../../../components/dashboard/Header';
import Sidebar from '../../../components/dashboard/Sidebar';
import StatsCards from '../../../components/dashboard/StatsCards';
import PaymentChart from '../../../components/dashboard/PaymentChart';
import MetricsCharts from '../../../components/dashboard/MetricsCharts';
import LeadsTable from '../../../components/dashboard/LeadsTable';
import UpcomingSchedule from '../../../components/dashboard/UpcomingSchedule';
import ProjectStatus from '../../../components/dashboard/ProjectStatus';
import TeamProgress from '../../../components/dashboard/TeamProgress';
import SalesActivity from '../../../components/dashboard/SalesActivity';
import LatestLeads from '../../../components/dashboard/LatestLeads';

function DashboardContent() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200 overflow-hidden">
      {/* Sidebar - Pass mobile state */}
      <Sidebar 
        collapsed={sidebarCollapsed} 
        setCollapsed={setSidebarCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden w-full lg:w-auto">
        {/* Header - Pass mobile state */}
        <Header 
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          mobileOpen={mobileOpen}
          setMobileOpen={setMobileOpen}
        />

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {/* Stats Cards */}
          <StatsCards />

          {/* Payment Chart + Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <div className="lg:col-span-2">
              <PaymentChart />
            </div>
               <div>
              <SalesActivity />
            </div>
          </div>

          {/* Metrics Charts */}
          <MetricsCharts />

          {/* Leads Overview and Table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-4 lg:mb-6">
            <LeadsTable />
            <LatestLeads></LatestLeads>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
            <UpcomingSchedule />
            <ProjectStatus />
            <TeamProgress />
          </div>
        </main>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
   
      <DashboardContent />

  );
}