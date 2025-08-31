'use client';

import React from 'react';
import { 
  BarChart3,
  Calendar,
  Users,
  Settings,
  Shield,
  Sun,
  Moon
} from 'lucide-react';

const DashboardSidebar = ({ 
  isOpen,
  currentPage,
  setCurrentPage,
  isDarkMode,
  setIsDarkMode,
  currentUser
}) => {
  const theme = {
    light: {
      bg: '#ffffff',
      cardBg: '#f8fafc',
      sidebarBg: '#ffffff',
      text: '#1e293b',
      textSecondary: '#64748b',
      border: '#e2e8f0',
      accent: '#3b82f6'
    },
    dark: {
      bg: '#0f172a',
      cardBg: '#1e293b',
      sidebarBg: '#1e293b',
      text: '#f8fafc',
      textSecondary: '#94a3b8',
      border: '#334155',
      accent: '#3b82f6'
    }
  };

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  const menuItems = [
    { 
      id: 'dashboard',
      icon: BarChart3, 
      label: 'Dashboard',
      description: 'Overview & Analytics'
    },
    { 
      id: 'calendar',
      icon: Calendar, 
      label: 'Calendar',
      description: 'Schedule & Events'
    },
    { 
      id: 'team',
      icon: Users, 
      label: 'Team',
      description: 'Team Management'
    },
    { 
      id: 'settings',
      icon: Settings, 
      label: 'Settings',
      description: 'App Configuration'
    }
  ];

  // Add admin panel if user is admin
  if (currentUser?.role === 'admin') {
    menuItems.push({
      id: 'admin',
      icon: Shield,
      label: 'Admin Panel',
      description: 'System Administration'
    });
  }

  return (
    <div 
      className={`${isOpen ? 'w-72' : 'w-16'} transition-all duration-300 ease-in-out border-r flex flex-col shadow-lg h-full`}
      style={{ backgroundColor: currentTheme.sidebarBg, borderColor: currentTheme.border }}
    >
      {/* Logo Section */}
      <div className="p-6 border-b" style={{ borderColor: currentTheme.border }}>
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg">
              <div className="w-6 h-6 bg-white rounded-md flex items-center justify-center">
                <div className="w-3 h-3 bg-gradient-to-br from-blue-500 to-purple-500 rounded-sm"></div>
              </div>
            </div>
            <div className="absolute inset-0 w-10 h-10 bg-gradient-to-br from-blue-500 via-purple-500 to-teal-500 rounded-xl blur-md opacity-30 -z-10"></div>
          </div>
          {isOpen && (
            <div>
              <h1 className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                TaskFlow
              </h1>
              <p className="text-xs" style={{ color: currentTheme.textSecondary }}>
                Pro Version
              </p>
            </div>
          )}
        </div>
      </div>

      {/* User Section */}
      <div className="p-4 border-b" style={{ borderColor: currentTheme.border }}>
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
              {currentUser?.name?.[0]?.toUpperCase() || 'U'}
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-400 border-2 border-white rounded-full"></div>
          </div>
          {isOpen && (
            <div className="flex-1">
              <p className="font-semibold" style={{ color: currentTheme.text }}>
                {currentUser?.name || 'User'}
              </p>
              <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
                {currentUser?.role || 'Member'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          {isOpen && (
            <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: currentTheme.textSecondary }}>
              Main Menu
            </h3>
          )}
          <ul className="space-y-1">
            {menuItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setCurrentPage(item.id)}
                  className={`group relative flex items-center gap-3 p-3 rounded-xl transition-all duration-200 w-full text-left ${
                    currentPage === item.id
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                  style={currentPage !== item.id ? { color: currentTheme.text } : {}}
                >
                  <div className={`p-1 rounded-lg ${currentPage === item.id ? 'bg-white/20' : 'bg-transparent'}`}>
                    <item.icon className="w-5 h-5" />
                  </div>
                  {isOpen && (
                    <div className="flex-1">
                      <span className="font-medium">{item.label}</span>
                      <p className={`text-xs ${currentPage === item.id ? 'text-white/70' : 'text-gray-500'}`}>
                        {item.description}
                      </p>
                    </div>
                  )}
                  
                  {/* Tooltip for collapsed state */}
                  {!isOpen && (
                    <div className="absolute left-16 bg-gray-900 text-white px-2 py-1 rounded-md text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
                      {item.label}
                    </div>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Pro Features */}
      {isOpen && (
        <div className="p-4 border-t" style={{ borderColor: currentTheme.border }}>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-4 rounded-xl">
            <h4 className="font-semibold mb-1" style={{ color: currentTheme.text }}>
              Pro Features
            </h4>
            <p className="text-xs mb-3" style={{ color: currentTheme.textSecondary }}>
              Advanced analytics & team collaboration
            </p>
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-2 px-4 rounded-lg text-sm font-medium hover:shadow-lg transition-shadow">
              Upgrade Now
            </button>
          </div>
        </div>
      )}

      {/* Dark Mode Toggle */}
      <div className="p-4 border-t" style={{ borderColor: currentTheme.border }}>
        <button
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="flex items-center gap-3 p-3 w-full rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors group"
          style={{ color: currentTheme.text }}
        >
          <div className="p-1 rounded-lg bg-gray-100 dark:bg-gray-800 group-hover:bg-gray-200 dark:group-hover:bg-gray-700">
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </div>
          {isOpen && (
            <div className="flex-1 text-left">
              <span className="font-medium">{isDarkMode ? 'Light Mode' : 'Dark Mode'}</span>
              <p className="text-xs" style={{ color: currentTheme.textSecondary }}>
                {isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              </p>
            </div>
          )}
          
          {!isOpen && (
            <div className="absolute left-16 bg-gray-900 text-white px-2 py-1 rounded-md text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50">
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </div>
          )}
        </button>
      </div>

      {/* Footer */}
      <div className="p-4 border-t" style={{ borderColor: currentTheme.border }}>
        {isOpen && (
          <div className="text-center">
            <p className="text-xs" style={{ color: currentTheme.textSecondary }}>
              © 2025 TaskFlow Pro
            </p>
            <p className="text-xs" style={{ color: currentTheme.textSecondary }}>
              Version 2.1.0
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardSidebar;