'use client';

import React, { useState } from 'react';
import { 
  Menu,
  X,
  Bell,
  Search,
  Plus,
  User,
  LogOut,
  Settings,
  HelpCircle
} from 'lucide-react';
import { signOut } from 'next-auth/react';

const DashboardNavbar = ({ 
  sidebarOpen,
  toggleSidebar,
  currentPage,
  currentUser,
  isDarkMode
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const theme = {
    light: {
      bg: '#ffffff',
      cardBg: '#f8fafc',
      text: '#1e293b',
      textSecondary: '#64748b',
      border: '#e2e8f0',
      accent: '#3b82f6'
    },
    dark: {
      bg: '#0f172a',
      cardBg: '#1e293b',
      text: '#f8fafc',
      textSecondary: '#94a3b8',
      border: '#334155',
      accent: '#3b82f6'
    }
  };

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  const notifications = [
    {
      id: 1,
      title: 'New task assigned',
      message: 'Design system update task has been assigned to you',
      time: '2 min ago',
      unread: true,
      type: 'task'
    },
    {
      id: 2,
      title: 'Meeting reminder',
      message: 'Team standup in 15 minutes',
      time: '13 min ago',
      unread: true,
      type: 'meeting'
    },
    {
      id: 3,
      title: 'Project completed',
      message: 'Homepage redesign project has been completed',
      time: '1 hour ago',
      unread: false,
      type: 'success'
    }
  ];

  const pageLabels = {
    dashboard: 'Task Dashboard',
    calendar: 'Calendar View',
    team: 'Team Management',
    settings: 'Settings',
    admin: 'Admin Panel'
  };

  const NotificationDropdown = () => (
    <div 
      className="absolute right-0 top-12 w-80 border rounded-xl shadow-xl z-50 max-h-96 overflow-y-auto"
      style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}
    >
      <div className="p-4 border-b" style={{ borderColor: currentTheme.border }}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold" style={{ color: currentTheme.text }}>
            Notifications
          </h3>
          <span className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
            {notifications.filter(n => n.unread).length} new
          </span>
        </div>
      </div>
      <div className="divide-y" style={{ '--tw-divide-color': currentTheme.border }}>
        {notifications.map((notification) => (
          <div 
            key={notification.id}
            className={`p-4 hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer ${
              notification.unread ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''
            }`}
          >
            <div className="flex items-start gap-3">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                notification.unread ? 'bg-blue-500' : 'bg-gray-300'
              }`} />
              <div className="flex-1">
                <h4 className="font-medium text-sm" style={{ color: currentTheme.text }}>
                  {notification.title}
                </h4>
                <p className="text-sm mt-1" style={{ color: currentTheme.textSecondary }}>
                  {notification.message}
                </p>
                <p className="text-xs mt-2" style={{ color: currentTheme.textSecondary }}>
                  {notification.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="p-4 border-t text-center" style={{ borderColor: currentTheme.border }}>
        <button className="text-sm text-blue-500 hover:text-blue-600 font-medium">
          View all notifications
        </button>
      </div>
    </div>
  );

  const UserDropdown = () => (
    <div 
      className="absolute right-0 top-12 w-64 border rounded-xl shadow-xl z-50"
      style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}
    >
      {/* User Info */}
      <div className="p-4 border-b" style={{ borderColor: currentTheme.border }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {currentUser?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <p className="font-semibold" style={{ color: currentTheme.text }}>
              {currentUser?.name || 'User'}
            </p>
            <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
              {currentUser?.email || 'user@example.com'}
            </p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="p-2">
        {[
          { icon: User, label: 'Profile', href: '/profile' },
          { icon: Settings, label: 'Settings', action: () => setCurrentPage('settings') },
          { icon: HelpCircle, label: 'Help Center', href: '/help' },
        ].map((item, index) => (
          <button
            key={index}
            onClick={item.action || (() => window.location.href = item.href)}
            className="flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors w-full text-left"
            style={{ color: currentTheme.text }}
          >
            <item.icon className="w-4 h-4" />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="p-2 border-t" style={{ borderColor: currentTheme.border }}>
        <button 
          onClick={() => signOut()}
          className="flex items-center gap-3 p-3 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors w-full text-red-600 text-left"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm">Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <header 
      className="border-b backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 sticky top-0 z-40" 
      style={{ borderColor: currentTheme.border }}
    >
      <div className="flex items-center justify-between px-6 py-4">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          {/* Sidebar Toggle */}
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors flex items-center justify-center"
            style={{ color: currentTheme.text }}
            title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Page Title */}
          <div>
            <h1 className="text-xl font-bold" style={{ color: currentTheme.text }}>
              {pageLabels[currentPage] || 'Dashboard'}
            </h1>
            <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
              Welcome back, {currentUser?.name || 'User'}!
            </p>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search 
              className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2" 
              style={{ color: currentTheme.textSecondary }} 
            />
            <input
              type="text"
              placeholder="Search tasks, projects, or team members... ⌘K"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-12 py-2.5 rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow"
              style={{ 
                backgroundColor: currentTheme.cardBg,
                borderColor: currentTheme.border,
                color: currentTheme.text
              }}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
              <kbd className="px-1.5 py-0.5 text-xs border rounded" style={{ 
                color: currentTheme.textSecondary,
                borderColor: currentTheme.border
              }}>
                ⌘K
              </kbd>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Quick Action Button */}
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all flex items-center gap-2">
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">New Task</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors relative"
              style={{ color: currentTheme.text }}
            >
              <Bell className="w-5 h-5" />
              {notifications.filter(n => n.unread).length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                  {notifications.filter(n => n.unread).length}
                </span>
              )}
            </button>
            {showNotifications && <NotificationDropdown />}
          </div>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {currentUser?.name?.[0]?.toUpperCase() || 'U'}
              </div>
              <span className="hidden md:inline font-medium" style={{ color: currentTheme.text }}>
                {currentUser?.name || 'User'}
              </span>
            </button>
            {showUserMenu && <UserDropdown />}
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="px-6 py-3 border-t bg-gray-50/50 dark:bg-gray-800/50" style={{ borderColor: currentTheme.border }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span style={{ color: currentTheme.textSecondary }}>3 Active Projects</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <span style={{ color: currentTheme.textSecondary }}>5 Pending Tasks</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span style={{ color: currentTheme.textSecondary }}>Team Online: 8/12</span>
            </div>
          </div>
          <div className="text-sm" style={{ color: currentTheme.textSecondary }}>
            Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>

      {/* Click outside handlers */}
      {(showNotifications || showUserMenu) && (
        <div 
          className="fixed inset-0 z-30" 
          onClick={() => {
            setShowNotifications(false);
            setShowUserMenu(false);
          }}
        />
      )}
    </header>
  );
};

export default DashboardNavbar;