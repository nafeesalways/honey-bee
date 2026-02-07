// app/projects/view/page.jsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Plus,
  Share2,
  CheckCircle,
  Clock,
  BarChart3,
  PlayCircle,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Sidebar from "../../../../components/dashboard/Sidebar";
import Header from "../../../../components/dashboard/Header";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export default function ProjectViewPage() {
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "activity", label: "Activity" },
    { id: "timesheets", label: "Timesheets" },
    { id: "milestones", label: "Milestones" },
    { id: "discussions", label: "Discussions" },
  ];

  const teamMembers = [
    { id: 1, avatar: "https://i.pravatar.cc/150?img=1" },
    { id: 2, avatar: "https://i.pravatar.cc/150?img=2" },
    { id: 3, avatar: "https://i.pravatar.cc/150?img=3" },
    { id: 4, avatar: "https://i.pravatar.cc/150?img=4" },
  ];

  // Chart data
  const openTasksData = [
    { month: "Jan 23", tasks: 420, completed: 380 },
    { month: "Feb 23", tasks: 450, completed: 400 },
    { month: "Mar 23", tasks: 380, completed: 350 },
    { month: "Apr 23", tasks: 500, completed: 450 },
    { month: "May 23", tasks: 460, completed: 420 },
    { month: "Jun 23", tasks: 520, completed: 480 },
  ];

  const daysLeftData = [
    { month: "Jan 23", days: 100 },
    { month: "Feb 23", days: 85 },
    { month: "Mar 23", days: 95 },
    { month: "Apr 23", days: 70 },
    { month: "May 23", days: 90 },
    { month: "Jun 23", days: 65 },
  ];

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-3">
          <p className="text-xs font-medium text-gray-900 dark:text-white mb-2">
            {label}
          </p>
          {payload.map((entry, index) => (
            <p key={index} className="text-xs text-gray-600 dark:text-gray-400">
              <span className="font-medium" style={{ color: entry.color }}>
                {entry.name}:
              </span>{" "}
              {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const renderEmptyState = (message) => (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mb-4">
        <Plus className="w-8 h-8 text-gray-400 dark:text-gray-500" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {message}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">
        There is no activity on this project
      </p>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Content - 9 columns on desktop, full width on mobile */}
            <div className="lg:col-span-9 p-4 md:p-6">
              {/* Project Header */}
              <div className="mb-6 md:mb-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-4">
                  <div className="flex-1">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white mb-2">
                      Duralux | CRM Applications & Admin Dashboar
                    </h2>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs md:text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">
                      In Progress
                    </span>
                  </div>
                </div>

                {/* Team Members */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs md:text-sm font-medium text-gray-700 dark:text-gray-300">
                    CRM DASHBOARD
                  </span>
                  <div className="flex items-center -space-x-2">
                    {teamMembers.map((member) => (
                      <div
                        key={member.id}
                        className="relative w-7 h-7 md:w-8 md:h-8"
                      >
                        <Image
                          src={member.avatar}
                          alt="Team member"
                          fill
                          className="rounded-full border-2 border-white dark:border-gray-800 object-cover"
                        />
                      </div>
                    ))}
                    <div className="w-7 h-7 md:w-8 md:h-8 rounded-full bg-gray-200 dark:bg-gray-700 border-2 border-white dark:border-gray-800 flex items-center justify-center">
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">
                        +257
                      </span>
                    </div>
                  </div>
                  <span className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                    261 members
                  </span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6 md:mb-8 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 md:p-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-2">
                  <h3 className="text-xs md:text-sm font-semibold text-gray-900 dark:text-white">
                    Products In Progress
                  </h3>
                  <span className="text-xs md:text-sm text-gray-500 dark:text-gray-400">
                    99.00% Tasks Completed (79%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: "79%" }}
                  ></div>
                </div>
              </div>

              {/* Project Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 mb-6 md:mb-8">
                <div className="space-y-3 md:space-y-4">
                  <div className="flex justify-between py-2 md:py-3 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                      Project
                    </span>
                    <span className="text-xs md:text-sm text-gray-900 dark:text-white text-right">
                      #01 - CRM Applications - E-CRM
                    </span>
                  </div>
                  <div className="flex justify-between py-2 md:py-3 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                      Status
                    </span>
                    <span className="text-xs md:text-sm text-gray-900 dark:text-white">
                      In Progress
                    </span>
                  </div>
                  <div className="flex justify-between py-2 md:py-3 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                      Start Date
                    </span>
                    <span className="text-xs md:text-sm text-gray-900 dark:text-white">
                      2023-02-20
                    </span>
                  </div>
                  <div className="flex justify-between py-2 md:py-3 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                      Hourly Rate
                    </span>
                    <span className="text-xs md:text-sm text-gray-900 dark:text-white">
                      $25.00
                    </span>
                  </div>
                </div>

                <div className="space-y-3 md:space-y-4">
                  <div className="flex justify-between py-2 md:py-3 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                      Billing Type
                    </span>
                    <span className="text-xs md:text-sm text-gray-900 dark:text-white">
                      Project Hours
                    </span>
                  </div>
                  <div className="flex justify-between py-2 md:py-3 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                      Customer
                    </span>
                    <span className="text-xs md:text-sm text-gray-900 dark:text-white">
                      Green Cole
                    </span>
                  </div>
                  <div className="flex justify-between py-2 md:py-3 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                      End Date
                    </span>
                    <span className="text-xs md:text-sm text-gray-900 dark:text-white">
                      2023-02-20
                    </span>
                  </div>
                  <div className="flex justify-between py-2 md:py-3 border-b border-gray-200 dark:border-gray-700">
                    <span className="text-xs md:text-sm font-medium text-gray-600 dark:text-gray-400">
                      Logged Hours
                    </span>
                    <span className="text-xs md:text-sm text-gray-900 dark:text-white">
                      00:00:00
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white mb-3 md:mb-4">
                  Description
                </h3>
                <div className="text-xs md:text-sm text-gray-600 dark:text-gray-400 leading-relaxed space-y-3 md:space-y-4">
                  <p>
                    CRM (Customer Relationship Management) applications are
                    software tools that help organizations manage interactions
                    with their customers, streamline sales and marketing
                    activities, and improve overall customer satisfaction. There
                    are many different CRM applications available, ranging from
                    simple contact management tools to more sophisticated
                    platforms.
                  </p>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    Some of the common features of CRM applications include:
                  </p>
                  <ul className="list-disc list-inside space-y-1.5 md:space-y-2 ml-2 md:ml-4">
                    <li>
                      Contact Management: Allows organizations to store and
                      manage customer data, including names, addresses, phone
                      numbers, and email addresses.
                    </li>
                    <li>
                      Sales Management: Helps organizations track leads,
                      opportunities, and deals through the sales pipeline, and
                      provides insights into sales performance.
                    </li>
                    <li>
                      Task Management: Helps organizations manage their sales
                      pipeline, track leads and deals, and automate sales
                      performance.
                    </li>
                    <li>
                      Customer Service and Support: Allows organizations to
                      track and manage customer service requests and provide
                      timely support to customers via various channels.
                    </li>
                    <li>
                      Reporting and Analytics: Provides insights into sales,
                      customer, and marketing data, allowing organizations to
                      make data-driven decisions.
                    </li>
                    <li>
                      Analytics and Reporting: Provides insights into customer
                      behavior, sales trends, and other key metrics that help
                      organizations make data-driven decisions.
                    </li>
                  </ul>
                  <p>
                    Some popular CRM applications include Salesforce, Microsoft
                    Dynamics 365, HubSpot, Zoho CRM, and Freshsales. The choice
                    of CRM application depends on an organizations specific
                    needs and budget.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sidebar Stats - 3 columns on desktop, full width on mobile */}
            <div className="lg:col-span-3 p-4 md:p-6 space-y-3 md:space-y-4 bg-gray-50 dark:bg-gray-900/50 lg:bg-transparent">
              {/* Stats Cards - 2x2 Grid */}
              <div className="grid grid-cols-2 gap-2 md:gap-3">
                {/* Logged Hours */}
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-2.5 md:p-3">
                  <div className="flex items-center gap-1.5 md:gap-2 mb-1.5 md:mb-2">
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center">
                      <Clock className="w-3.5 h-3.5 md:w-4 md:h-4 text-blue-600 dark:text-blue-400" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-0.5 md:mb-1">
                    Logged Hours
                  </p>
                  <p className="text-sm md:text-base font-bold text-gray-900 dark:text-white">
                    00:00
                  </p>
                  <p className="text-xs text-blue-600 dark:text-blue-400 truncate">
                    Total Billed: 00:00
                  </p>
                </div>

                {/* Unbilled Hours */}
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-2.5 md:p-3">
                  <div className="flex items-center gap-1.5 md:gap-2 mb-1.5 md:mb-2">
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-yellow-100 dark:bg-yellow-900/40 rounded-lg flex items-center justify-center">
                      <Clock className="w-3.5 h-3.5 md:w-4 md:h-4 text-yellow-600 dark:text-yellow-400" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-0.5 md:mb-1">
                    Unbilled Hours
                  </p>
                  <p className="text-sm md:text-base font-bold text-gray-900 dark:text-white">
                    00:00
                  </p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-400 truncate">
                    Total Billed: 00:00
                  </p>
                </div>

                {/* Billed Hours */}
                <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-2.5 md:p-3">
                  <div className="flex items-center gap-1.5 md:gap-2 mb-1.5 md:mb-2">
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-green-100 dark:bg-green-900/40 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-3.5 h-3.5 md:w-4 md:h-4 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-0.5 md:mb-1">
                    Billed Hours
                  </p>
                  <p className="text-sm md:text-base font-bold text-gray-900 dark:text-white">
                    00:00
                  </p>
                  <p className="text-xs text-green-600 dark:text-green-400 truncate">
                    Total Billed: 00:00
                  </p>
                </div>

                {/* Unbilled Hours 2 */}
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-2.5 md:p-3">
                  <div className="flex items-center gap-1.5 md:gap-2 mb-1.5 md:mb-2">
                    <div className="w-7 h-7 md:w-8 md:h-8 bg-red-100 dark:bg-red-900/40 rounded-lg flex items-center justify-center">
                      <Clock className="w-3.5 h-3.5 md:w-4 md:h-4 text-red-600 dark:text-red-400" />
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400 mb-0.5 md:mb-1">
                    Unbilled Hours
                  </p>
                  <p className="text-sm md:text-base font-bold text-gray-900 dark:text-white">
                    00:00
                  </p>
                  <p className="text-xs text-red-600 dark:text-red-400 truncate">
                    Total Billed: 00:00
                  </p>
                </div>
              </div>

              {/* Open Tasks Chart */}
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 md:p-4">
                <h4 className="text-xs font-semibold text-gray-900 dark:text-white mb-2 md:mb-3 border-b border-orange-400 pb-2">
                  36 / 20 Open Tasks
                </h4>
                <ResponsiveContainer width="100%" height={120}>
                  <LineChart data={openTasksData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#374151"
                      opacity={0.1}
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#9ca3af", fontSize: 10 }}
                      axisLine={{ stroke: "#374151" }}
                    />
                    <YAxis
                      tick={{ fill: "#9ca3af", fontSize: 10 }}
                      axisLine={{ stroke: "#374151" }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="tasks"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      dot={{ fill: "#3b82f6", r: 3 }}
                      activeDot={{ r: 5 }}
                      name="Total Tasks"
                    />
                    <Line
                      type="monotone"
                      dataKey="completed"
                      stroke="#94a3b8"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      dot={{ fill: "#94a3b8", r: 3 }}
                      activeDot={{ r: 5 }}
                      name="Completed"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Days Left Chart */}
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 md:p-4">
                <h4 className="text-xs font-semibold text-gray-900 dark:text-white mb-2 md:mb-3 border-b border-green-400 pb-2">
                  38 / 20 Days Left
                </h4>
                <ResponsiveContainer width="100%" height={120}>
                  <AreaChart data={daysLeftData}>
                    <defs>
                      <linearGradient
                        id="colorDays"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#10b981"
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="95%"
                          stopColor="#10b981"
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#374151"
                      opacity={0.1}
                    />
                    <XAxis
                      dataKey="month"
                      tick={{ fill: "#9ca3af", fontSize: 10 }}
                      axisLine={{ stroke: "#374151" }}
                    />
                    <YAxis
                      tick={{ fill: "#9ca3af", fontSize: 10 }}
                      axisLine={{ stroke: "#374151" }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="days"
                      stroke="#10b981"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorDays)"
                      name="Days Left"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      case "activity":
        return renderEmptyState("No activity yet");
      case "timesheets":
        return renderEmptyState("No timesheets yet");
      case "milestones":
        return renderEmptyState("No milestones yet");
      case "discussions":
        return renderEmptyState("No discussions yet");
      default:
        return null;
    }
  };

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

        <main className="flex-1 overflow-y-auto">
          {/* Breadcrumb */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 md:px-6 py-3 md:py-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h1 className="text-lg md:text-xl font-semibold text-gray-900 dark:text-white">
                  Projects
                </h1>
                <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Home / View
                </p>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0">
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors shrink-0">
                  <CheckCircle className="w-4 h-4 md:w-5 md:h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors shrink-0">
                  <Clock className="w-4 h-4 md:w-5 md:h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors shrink-0">
                  <BarChart3 className="w-4 h-4 md:w-5 md:h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors shrink-0">
                  <PlayCircle className="w-4 h-4 md:w-5 md:h-5 text-gray-600 dark:text-gray-400" />
                </button>
                <Link
                  href="/projects/create"
                  className="px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors flex items-center gap-2 shrink-0"
                >
                  <Plus className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="hidden sm:inline">CREATE PROJECT</span>
                  <span className="sm:hidden">CREATE</span>
                </Link>
                <button className="px-3 md:px-4 py-2 text-xs md:text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 rounded-lg transition-colors flex items-center gap-2 shrink-0">
                  <Share2 className="w-3 h-3 md:w-4 md:h-4" />
                  <span className="hidden sm:inline">SHARE PROJECT</span>
                  <span className="sm:hidden">SHARE</span>
                </button>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
            <div className="px-4 md:px-6">
              <div className="flex gap-4 md:gap-8 min-w-max">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 md:py-4 text-xs md:text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? "border-blue-600 text-blue-600 dark:text-blue-400"
                        : "border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="bg-white dark:bg-gray-800">{renderContent()}</div>
        </main>
      </div>
    </div>
  );
}
