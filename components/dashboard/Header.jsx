// components/dashboard/Header.jsx
'use client';

import { 
  Search, Bell, Moon, Sun, Menu, Maximize, 
  MessageSquare, ChevronDown, Grid, Filter
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

const megaMenuItems = [
  {
    title: 'General',
    icon: '📊',
    items: ['Dashboard', 'Analytics', 'Reports', 'Settings']
  },
  {
    title: 'Applications',
    icon: '📱',
    items: ['Email', 'Calendar', 'Chat', 'File Manager']
  },
  {
    title: 'Integrations',
    icon: '🔗',
    items: ['Slack', 'Google Drive', 'Dropbox', 'OneDrive']
  },
  {
    title: 'Components',
    icon: '🧩',
    items: ['Buttons', 'Forms', 'Tables', 'Cards']
  },
  {
    title: 'Authentication',
    icon: '🔐',
    items: ['Login', 'Register', 'Forgot Password', '2FA']
  },
  {
    title: 'Miscellaneous',
    icon: '⚙️',
    items: ['Error 404', 'Error 500', 'Maintenance', 'Coming Soon']
  },
];

const countries = [
  { name: 'English', code: 'EN', flag: '🇺🇸' },
  { name: 'Español', code: 'ES', flag: '🇪🇸' },
  { name: 'Français', code: 'FR', flag: '🇫🇷' },
  { name: 'Deutsch', code: 'DE', flag: '🇩🇪' },
  { name: 'বাংলা', code: 'BD', flag: '🇧🇩' },
  { name: '中文', code: 'CN', flag: '🇨🇳' },
];

const dateRangeOptions = [
  { label: 'Today', value: 'today' },
  { label: 'Yesterday', value: 'yesterday' },
  { label: 'This Week', value: 'this_week' },
  { label: 'Last Week', value: 'last_week' },
  { label: 'This Month', value: 'this_month' },
  { label: 'Last Month', value: 'last_month' },
  { label: 'Custom Date', value: 'custom' },
];

export default function Header({ sidebarCollapsed, setSidebarCollapsed, mobileOpen, setMobileOpen }) {
  const { darkMode, toggleDarkMode } = useTheme();
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [countryDropdown, setCountryDropdown] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [dateRangeOpen, setDateRangeOpen] = useState(false);
  const [selectedDateRange, setSelectedDateRange] = useState('this_month');
  const [customDateRange, setCustomDateRange] = useState('FEB 01,26 - FEB 28,26');
  
  const megaMenuRef = useRef(null);
  const countryRef = useRef(null);
  const dateRangeRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (megaMenuRef.current && !megaMenuRef.current.contains(event.target)) {
        setMegaMenuOpen(false);
      }
      if (countryRef.current && !countryRef.current.contains(event.target)) {
        setCountryDropdown(false);
      }
      if (dateRangeRef.current && !dateRangeRef.current.contains(event.target)) {
        setDateRangeOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleDateRangeSelect = (value) => {
    setSelectedDateRange(value);
    if (value !== 'custom') {
      setDateRangeOpen(false);
    }
  };

  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 transition-colors duration-200">
      {/* Top Bar */}
      <div className="px-4 lg:px-6 py-3 lg:py-4">
        <div className="flex items-center justify-between">
          {/* Left Side */}
          <div className="flex items-center gap-2 lg:gap-4">
            {/* Hamburger Menu */}
            <button
              onClick={() => {
                setMobileOpen(!mobileOpen);
                if (window.innerWidth >= 1024) {
                  setSidebarCollapsed(!sidebarCollapsed);
                }
              }}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <Menu className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>

            {/* Mega Menu - Hidden on mobile */}
            <div className="hidden md:block relative" ref={megaMenuRef}>
              <button
                onClick={() => setMegaMenuOpen(!megaMenuOpen)}
                onMouseEnter={() => setMegaMenuOpen(true)}
                className="flex items-center gap-2 px-3 lg:px-4 py-2 border border-blue-500 dark:border-blue-400 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
              >
                <div className="w-2 h-2 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
                <span className="text-xs lg:text-sm font-medium">MEGA MENU</span>
              </button>

              {megaMenuOpen && (
                <div
                  onMouseLeave={() => setMegaMenuOpen(false)}
                  className="absolute top-full left-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-2xl w-150 lg:w-175 z-50 animate-fadeIn"
                >
                  <div className="p-6 grid grid-cols-2 lg:grid-cols-3 gap-6">
                    {megaMenuItems.map((section, index) => (
                      <div key={index}>
                        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-gray-200 dark:border-gray-700">
                          <span className="text-xl">{section.icon}</span>
                          <h4 className="font-semibold text-gray-800 dark:text-white text-sm">
                            {section.title}
                          </h4>
                        </div>
                        <ul className="space-y-2">
                          {section.items.map((item, itemIndex) => (
                            <li key={itemIndex}>
                              <a
                                href="#"
                                className="block text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 px-2 py-1 rounded transition-colors"
                              >
                                {item}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-2 lg:gap-3">
            {/* Search - Hidden on mobile */}
            <div className="hidden md:block relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-200 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-white w-48 lg:w-64 transition-colors"
              />
            </div>

            {/* Search Icon - Mobile only */}
            <button className="md:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
              <Search className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>

            {/* Country - Hidden on mobile */}
            <div className="hidden lg:block relative" ref={countryRef}>
              <button
                onClick={() => setCountryDropdown(!countryDropdown)}
                className="flex items-center gap-2 px-3 py-2 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="text-lg">{selectedCountry.flag}</span>
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                  {selectedCountry.code}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-500" />
              </button>

              {countryDropdown && (
                <div className="absolute top-full right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl w-48 z-50 py-2">
                  {countries.map((country, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setSelectedCountry(country);
                        setCountryDropdown(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                      <span className="text-xl">{country.flag}</span>
                      <div className="flex-1 text-left">
                        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
                          {country.name}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {country.code}
                        </p>
                      </div>
                      {selectedCountry.code === country.code && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Fullscreen - Hidden on mobile */}
            <button className="hidden lg:block p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <Maximize className="w-5 h-5 text-gray-600 dark:text-gray-300" />
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              {darkMode ? (
                <Sun className="w-5 h-5 text-yellow-400" />
              ) : (
                <Moon className="w-5 h-5 text-gray-600" />
              )}
            </button>

            {/* Notifications */}
            <button className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full ring-2 ring-white dark:ring-gray-800"></span>
            </button>

            {/* Messages - Hidden on mobile */}
            <button className="hidden md:block relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <MessageSquare className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-800"></span>
            </button>

            {/* Profile */}
            <button className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">
                JD
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Breadcrumb & Filter Section */}
      <div className="px-4 lg:px-6 py-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between flex-wrap gap-3">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2">
            <h2 className="text-base lg:text-lg font-semibold text-gray-800 dark:text-white">
              Dashboard
            </h2>
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <ChevronDown className="w-4 h-4 text-gray-400 -rotate-90" />
              <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
                Home
              </a>
              <ChevronDown className="w-4 h-4 text-gray-400 -rotate-90" />
              <span className="text-gray-500 dark:text-gray-500">Dashboard</span>
            </div>
          </div>

          {/* Date Range Selector */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-600 dark:text-gray-400 font-medium">
              {customDateRange}
            </span>
            
            <div className="relative" ref={dateRangeRef}>
              <button
                onClick={() => setDateRangeOpen(!dateRangeOpen)}
                className="flex items-center gap-2 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-white dark:hover:bg-gray-700 transition-colors bg-white dark:bg-gray-800"
              >
                <Filter className="w-4 h-4 text-gray-600 dark:text-gray-400" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">FILTER</span>
              </button>

              {/* Date Range Dropdown */}
              {dateRangeOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-xl w-48 z-50 py-2">
                  {dateRangeOptions.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleDateRangeSelect(option.value)}
                      className={`
                        w-full text-left px-4 py-2.5 text-sm transition-colors
                        ${selectedDateRange === option.value
                          ? 'bg-blue-500 text-white font-medium'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                        }
                      `}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
