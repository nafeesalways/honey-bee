// components/dashboard/Sidebar.jsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, Users, Mail, Calendar, 
  ShoppingCart, FileText, Settings, ChevronDown, X,
  BarChart3, FolderKanban, MessageSquare, UserCircle,
  Send, DollarSign, Package, Grid, HelpCircle, LogOut
} from 'lucide-react';

const menuItems = [
  { 
    icon: LayoutDashboard, 
    label: 'Dashboards', 
    hasSubmenu: true,
    submenu: [
      { name: 'CRM', href: '/dashboard' },
      { name: 'Analytics', href: '/dashboard/analytics' }
    ]
  },
  { icon: BarChart3, label: 'Reports', hasSubmenu: false, href: '/reports' },
  { icon: Send, label: 'Applications', hasSubmenu: false, href: '/applications' },
  { icon: FileText, label: 'Proposal', hasSubmenu: false, href: '/proposal' },
  { icon: DollarSign, label: 'Payment', hasSubmenu: false, href: '/payment' },
  { icon: Users, label: 'Customers', hasSubmenu: false, href: '/customers' },
  { icon: UserCircle, label: 'Leads', hasSubmenu: false, href: '/leads' },
  { 
    icon: FolderKanban, 
    label: 'Projects', 
    hasSubmenu: true,
    submenu: [
      { name: 'Projects', href: '/projects' },
      { name: 'Projects View', href: '/projects/view' },
      { name: 'Projects Create', href: '/projects/create' }
    ]
  },
  { icon: Grid, label: 'Widgets', hasSubmenu: false, href: '/widgets' },
  { icon: Settings, label: 'Settings', hasSubmenu: false, href: '/settings' },
  { icon: UserCircle, label: 'Authentication', hasSubmenu: false, href: '/auth' },
  { icon: HelpCircle, label: 'Help Center', hasSubmenu: false, href: '/help' },
];

export default function Sidebar({ collapsed, setCollapsed, mobileOpen, setMobileOpen }) {
  const pathname = usePathname();
  const [expandedMenus, setExpandedMenus] = useState({ 
    Dashboards: pathname?.startsWith('/dashboard'),
    Projects: pathname?.startsWith('/projects')
  });

  const toggleMenu = (label) => {
    setExpandedMenus(prev => ({ ...prev, [label]: !prev[label] }));
  };

  const isActive = (href) => {
    return pathname === href;
  };

  const isParentActive = (submenu) => {
    return submenu?.some(item => pathname === item.href);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`
        ${collapsed ? 'w-20' : 'w-64'} 
        bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 
        flex flex-col transition-all duration-300
        fixed lg:relative inset-y-0 left-0 z-50
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Logo Header */}
        <div className="p-4 lg:p-6 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                D
              </div>
              <span className="text-xl font-bold text-gray-800 dark:text-white hidden lg:block">
                DURALUX
              </span>
            </div>
          )}
          {collapsed && (
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg mx-auto">
              D
            </div>
          )}
          
          {/* Mobile Close Button */}
          <button 
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1 hover:bg-gray-100 dark:hover:bg-gray-700 rounded"
          >
            <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          </button>
        </div>

        {/* Navigation Label */}
        {!collapsed && (
          <div className="px-4 pt-4 pb-2">
            <span className="text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              Navigation
            </span>
          </div>
        )}

        {/* Menu Items */}
        <nav className="flex-1 p-3 lg:p-4 overflow-y-auto">
          <ul className="space-y-1">
            {menuItems.map((item, index) => (
              <li key={index}>
                {item.hasSubmenu ? (
                  <>
                    <button
                      onClick={() => toggleMenu(item.label)}
                      className={`
                        w-full flex items-center ${collapsed ? 'justify-center' : 'justify-between'} 
                        px-3 py-2.5 rounded-lg transition-all duration-200
                        ${isParentActive(item.submenu)
                          ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-medium' 
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }
                      `}
                      title={collapsed ? item.label : ''}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-5 h-5 shrink-0" />
                        {!collapsed && (
                          <span className="text-sm font-medium">{item.label}</span>
                        )}
                      </div>
                      {!collapsed && (
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            expandedMenus[item.label] ? 'rotate-180' : ''
                          }`}
                        />
                      )}
                    </button>

                    {/* Submenu */}
                    {!collapsed && expandedMenus[item.label] && (
                      <ul className="ml-11 mt-1 space-y-1">
                        {item.submenu.map((subItem, subIndex) => (
                          <li key={subIndex}>
                            <Link
                              href={subItem.href}
                              onClick={() => setMobileOpen(false)}
                              className={`
                                block px-3 py-2 text-sm rounded-lg transition-colors
                                ${isActive(subItem.href)
                                  ? 'bg-blue-600 text-white font-medium'
                                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-700/50'
                                }
                              `}
                            >
                              {subItem.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`
                      w-full flex items-center ${collapsed ? 'justify-center' : 'justify-between'} 
                      px-3 py-2.5 rounded-lg transition-all duration-200
                      ${isActive(item.href)
                        ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white font-medium' 
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }
                    `}
                    title={collapsed ? item.label : ''}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className="w-5 h-5 shrink-0" />
                      {!collapsed && (
                        <span className="text-sm font-medium">{item.label}</span>
                      )}
                    </div>
                    {!collapsed && (
                      <ChevronDown className="w-4 h-4 -rotate-90" />
                    )}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
