'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  Activity, 
  Calendar, 
  Users, 
  Settings, 
  Sun, 
  Moon, 
  Bell,
  User,
  LogOut,
  Shield,
  Home,
  LayoutDashboard
} from 'lucide-react';

const Layout = ({ children, currentPage, setCurrentPage, isDarkMode, setIsDarkMode, currentUser }) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [profileImage, setProfileImage] = useState(null);
  const [profileData, setProfileData] = useState(null);
  const router = useRouter();

  // Debug: Track currentPage changes
  useEffect(() => {
    console.log('Current page changed to:', currentPage);
  }, [currentPage]);

  // Load profile image and data from localStorage
  useEffect(() => {
    const loadProfileData = () => {
      try {
        const savedProfileImage = localStorage.getItem('profileImage');
        const savedProfileData = localStorage.getItem('profileData');
        
        if (savedProfileImage) {
          setProfileImage(savedProfileImage);
        }
        
        if (savedProfileData) {
          const parsedData = JSON.parse(savedProfileData);
          setProfileData(parsedData);
        }
      } catch (error) {
        console.error('Error loading profile data:', error);
      }
    };

    loadProfileData();

    // Listen for storage changes (when profile is updated in other tabs/components)
    const handleStorageChange = (e) => {
      if (e.key === 'profileImage') {
        setProfileImage(e.newValue);
      } else if (e.key === 'profileData') {
        try {
          const newData = e.newValue ? JSON.parse(e.newValue) : null;
          setProfileData(newData);
        } catch (error) {
          console.error('Error parsing updated profile data:', error);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    
    // Also listen for custom events (for same-tab updates)
    const handleCustomProfileUpdate = () => {
      loadProfileData();
    };
    
    window.addEventListener('profileUpdated', handleCustomProfileUpdate);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('profileUpdated', handleCustomProfileUpdate);
    };
  }, []);

  const theme = {
    light: {
      bg: '#f0fdf4',           // Rest screen
      cardBg: '#f0fdf4',       // Same as bg
      text: '#111827',         // Dark text for light mode
      textSecondary: '#6b7280',
      border: '#d1fae5',
      accent: '#22c55e',       // Buttons, models, tabs, shadows
      sidebar: '#10b981',      // Sidebar
      topBar: '#15803d'        // Top bar
    },
    dark: {
      bg: '#1f2937',           // Rest screen
      cardBg: '#1f2937',       // Same as bg
      text: '#f9fafb',         // Light text for dark mode
      textSecondary: '#d1d5db',
      border: '#374151',
      accent: '#312e81',       // Buttons, models, tabs
      sidebar: '#10b981',      // Sidebar
      topBar: '#22c55e'        // Top bar
    }
  };

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  // Custom Logo Component
  const TaskFlowLogo = ({ size = 'full', className = '' }) => {
    if (size === 'icon') {
      return (
        <div className={`flex items-center justify-center ${className}`}>
          <div className="relative">
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/30">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className={`flex items-center gap-3 ${className}`}>
        <div className="relative">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/30 shadow-lg">
            <LayoutDashboard className="w-8 h-8 text-white" />
          </div>
        </div>
        <div className="flex flex-col">
          <span className="font-bold text-white text-lg tracking-tight font-['Poppins']">ECO SYNC</span>
          <span className="text-s text-white/60 font-['Poppins']">Management</span>
        </div>
      </div>
    );
  };

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, description: 'Overview & Analytics' },
    { id: 'calendar', label: 'Calendar', icon: Calendar, description: 'Schedule & Events' },
    { id: 'team', label: 'Team', icon: Users, description: 'Team Management' },
    { id: 'profile', label: 'Profile', icon: User, description: 'Personal Information' },
    ...(currentUser?.role === 'admin' ? [{ id: 'admin', label: 'Admin Panel', icon: Shield, description: 'System Administration' }] : []),
    { id: 'settings', label: 'Settings', icon: Settings, description: 'App Configuration' }
  ];

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  // Fixed navigation handler
  const handleNavigate = (pageId) => {
    console.log('Navigating to:', pageId);
    console.log('Current page before navigation:', currentPage);
    
    // Close any open menus first
    setShowUserMenu(false);
    setShowNotifications(false);
    
    // Set the page
    setCurrentPage(pageId);
    
    console.log('Navigation completed for:', pageId);
  };

  // Mock notifications
  const notifications = [
    {
      id: 1,
      title: "Task Deadline Approaching",
      message: "Design Homepage Wireframe is due tomorrow",
      time: "2 minutes ago",
      type: "warning"
    },
    {
      id: 2,
      title: "Task Completed",
      message: "You completed User Flow Documentation",
      time: "1 hour ago",
      type: "success"
    },
    {
      id: 3,
      title: "New Assignment",
      message: "You have been assigned a new task",
      time: "3 hours ago",
      type: "info"
    }
  ];

  const handleSignOut = async () => {
    try {
      // Clear profile data on logout
      localStorage.removeItem('profileImage');
      localStorage.removeItem('profileData');
      setProfileImage(null);
      setProfileData(null);
      
      await signOut({ redirect: false });
      router.push('/signin');
    } catch (error) {
      console.error('Sign out error:', error);
    }
  };

  // Get current user name and initials
  const getUserDisplayName = () => {
    if (profileData?.firstName && profileData?.lastName) {
      return `${profileData.firstName} ${profileData.lastName}`;
    }
    return currentUser?.name || currentUser?.email?.split('@')[0] || 'User';
  };

  const getUserInitials = () => {
    if (profileData?.firstName && profileData?.lastName) {
      return `${profileData.firstName.charAt(0)}${profileData.lastName.charAt(0)}`;
    }
    const name = currentUser?.name || currentUser?.email?.split('@')[0] || 'User';
    return name.charAt(0).toUpperCase();
  };

  const getUserEmail = () => {
    return profileData?.email || currentUser?.email || 'user@example.com';
  };

  const NotificationDropdown = () => (
    <AnimatePresence>
      {showNotifications && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute right-0 top-12 w-80 rounded-xl border shadow-lg z-50"
          style={{ 
            backgroundColor: isDarkMode ? '#312e81' : '#22c55e',
            borderColor: currentTheme.border,
            boxShadow: isDarkMode ? '0 10px 25px rgba(49, 46, 129, 0.3)' : '0 10px 25px rgba(34, 197, 94, 0.3)'
          }}
        >
          <div className="p-4 border-b" style={{ borderColor: currentTheme.border }}>
            <h3 className="font-semibold text-white font-['Poppins']">
              Notifications
            </h3>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {notifications.map((notification) => (
              <motion.div
                key={notification.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-4 border-b hover:bg-white/10 cursor-pointer"
                style={{ borderColor: currentTheme.border }}
              >
                <div className="flex items-start gap-3">
                  <div 
                    className={`w-2 h-2 rounded-full mt-2 ${
                      notification.type === 'warning' ? 'bg-yellow-400' :
                      notification.type === 'success' ? 'bg-green-400' : 'bg-blue-400'
                    }`}
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-sm text-white font-['Poppins']">
                      {notification.title}
                    </h4>
                    <p className="text-sm mt-1 text-white/80 font-['Poppins']">
                      {notification.message}
                    </p>
                    <span className="text-xs text-white/60 font-['Poppins']">
                      {notification.time}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="p-3 text-center border-t" style={{ borderColor: currentTheme.border }}>
            <button className="text-sm text-white hover:text-white/80 font-['Poppins']">
              View all notifications
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const UserDropdown = () => (
    <AnimatePresence>
      {showUserMenu && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="absolute right-0 top-12 w-64 rounded-xl border shadow-lg z-50"
          style={{ 
            backgroundColor: isDarkMode ? '#312e81' : '#22c55e',
            borderColor: currentTheme.border,
            boxShadow: isDarkMode ? '0 10px 25px rgba(49, 46, 129, 0.3)' : '0 10px 25px rgba(34, 197, 94, 0.3)'
          }}
        >
          <div className="p-4 border-b" style={{ borderColor: currentTheme.border }}>
            <div className="flex items-center gap-3">
              {/* Profile Image in Dropdown */}
              {profileImage ? (
                <img 
                  src={profileImage} 
                  alt="Profile" 
                  className="w-10 h-10 rounded-full object-cover border-2 border-white/30"
                  onError={() => setProfileImage(null)}
                />
              ) : (
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-medium font-['Poppins'] border-2 border-white/30"
                  style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
                >
                  {getUserInitials()}
                </div>
              )}
              <div>
                <p className="font-medium text-white font-['Poppins']">
                  {getUserDisplayName()}
                </p>
                <p className="text-sm text-white/80 font-['Poppins']">
                  {getUserEmail()}
                </p>
                <span className="text-xs px-2 py-1 rounded-full bg-white/20 text-white font-['Poppins']">
                  {currentUser?.role || 'user'}
                </span>
              </div>
            </div>
          </div>
          
          <div className="p-2">
            <motion.button
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              className="w-full flex items-center gap-3 p-3 rounded-lg text-left text-white font-['Poppins']"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Profile button clicked from dropdown');
                handleNavigate('profile');
              }}
            >
              <User className="w-4 h-4" />
              Profile
            </motion.button>
            <motion.button
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
              className="w-full flex items-center gap-3 p-3 rounded-lg text-left text-white font-['Poppins']"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                console.log('Settings button clicked from dropdown');
                handleNavigate('settings');
              }}
            >
              <Settings className="w-4 h-4" />
              Settings
            </motion.button>
            <div className="border-t my-2" style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }} />
            <motion.button
              whileHover={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
              className="w-full flex items-center gap-3 p-3 rounded-lg text-left text-red-300 hover:text-red-200 font-['Poppins']"
              onClick={handleSignOut}
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="h-screen flex font-['Poppins']" style={{ backgroundColor: currentTheme.bg }}>
      {/* Sidebar */}
      <motion.div 
        initial={false}
        animate={{ width: sidebarOpen ? 288 : 64 }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="border-r flex flex-col overflow-hidden"
        style={{ backgroundColor: currentTheme.sidebar, borderColor: currentTheme.border }}
      >
        {/* Logo Section with Click Handler */}
        <div className="p-4 border-b flex items-center justify-center" style={{ borderColor: currentTheme.border }}>
          <AnimatePresence mode="wait">
            {sidebarOpen ? (
              // Full Logo when sidebar is open - Click to Close
              <motion.div
                key="full-logo"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="cursor-pointer"
                onClick={toggleSidebar}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                title="Close sidebar"
              >
                <TaskFlowLogo size="full" />
              </motion.div>
            ) : (
              // Compact Icon Logo when sidebar is collapsed - Click to Open
              <motion.div
                key="compact-logo"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.2 }}
                className="cursor-pointer"
                onClick={toggleSidebar}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                title="Open sidebar"
              >
                <TaskFlowLogo size="icon" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-2">
          <div className="space-y-3">
            {navigationItems.map(({ id, label, icon: Icon, description }) => (
              <motion.button
                key={id}
                whileHover={{ x: sidebarOpen ? 4 : 0, scale: sidebarOpen ? 1 : 1.05 }}
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  console.log('Sidebar navigation clicked:', id);
                  handleNavigate(id);
                }}
                className="group relative w-full flex flex-col items-start text-left transition-all duration-300"
              >
                {/* Main Button Content */}
                <div 
                  className={`w-full flex items-center gap-3 p-4 rounded-2xl transition-all ${
                    currentPage === id ? 'shadow-' : ''
                  }`}
                
                >
                  <div className={`p-1 rounded-lg ${currentPage === id ? 'bg-white/20' : 'bg-transparent'}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <AnimatePresence>
                    {sidebarOpen && (
                      <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                        className="flex-1"
                      >
                        <span className="font-medium font-['Poppins']">{label}</span>
                        <p className={`text-xs font-['Poppins'] ${currentPage === id ? 'text-white/70' : 'text-white/60'}`}>
                          {description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Underline for Active State */}
                <AnimatePresence>
                  {currentPage === id && (
                    <motion.div
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: sidebarOpen ? '90%' : '80%', opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="h-1 rounded-full mt- self-center w-4xl"
                      style={{ 
                       backgroundColor: currentPage === id 
                      ? (isDarkMode ? '#22c55e': '#312e81')
                      : 'transparent',
                      }}
                    />
                  )}
                </AnimatePresence>
                
                {/* Tooltip for collapsed state */}
                {!sidebarOpen && (
                  <div className="absolute left-16 bg-gray-900 text-white px-2 py-1 rounded-md text-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 font-['Poppins']">
                    {label}
                  </div>
                )}
              </motion.button>
            ))}
          </div>
        </nav>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Header */}
        <div 
          className="h-22 border-b flex items-center justify-between px-6"
          style={{ backgroundColor: currentTheme.topBar, borderColor: currentTheme.border }}
        >
          <div className="flex items-center gap-4">
            <div>
              <h2 className="font-semibold capitalize text-white font-['Poppins']">
                {currentPage === 'dashboard' ? 'Task Dashboard' :
                 currentPage === 'calendar' ? 'Calendar View' :
                 currentPage === 'profile' ? 'User Profile' :
                 currentPage === 'admin' ? 'Admin Panel' :
                 currentPage === 'team' ? 'Team Management' :
                 currentPage === 'settings' ? 'Settings' : 'Dashboard'}
              </h2>
              <p className="text-sm text-white/80 font-['Poppins']">
                Welcome back, {getUserDisplayName()}!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <motion.button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="relative w-16 h-8 rounded-full transition-all duration-500 shadow-lg"
              style={{ backgroundColor: isDarkMode ? '#312e81' : '#22c55e' }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div
                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-md flex items-center justify-center"
                animate={{ x: isDarkMode ? 32 : 4 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                {isDarkMode ? <Moon className="w-3 h-3 text-gray-600" /> : <Sun className="w-3 h-3 text-yellow-500" />}
              </motion.div>
            </motion.button>

            {/* Notifications */}
            <div className="relative">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-lg relative bg-white/20 text-white hover:bg-white/30 transition-colors"
              >
                <Bell className="w-7 h-7" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
              </motion.button>
              <NotificationDropdown />
            </div>

            {/* User Menu - Updated with Profile Image */}
            <div className="relative group">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="relative"
              >
                {profileImage ? (
                  <img
                    src={profileImage}
                    alt={getUserDisplayName()}
                    className="w-14 h-14 rounded-full object-cover border-2 border-white/20 hover:border-white/40 transition-all duration-200 shadow-lg"
                    onError={() => {
                      console.error('Error loading navbar profile image');
                      setProfileImage(null);
                    }}
                  />
                ) : (
                  <div className="w-14 h-14 rounded-full flex items-center justify-center text-white font-medium border-2 border-white/20 hover:border-white/40 transition-all duration-200 bg-white/20 font-['Poppins'] shadow-lg">
                    {getUserInitials()}
                  </div>
                )}
              </motion.button>
              
              {/* Hover Tooltip */}
              <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                <div className="bg-gray-900 text-white px-2 py-1 rounded text-xs whitespace-nowrap font-['Poppins']">
                  {getUserDisplayName()}
                </div>
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 border-4 border-transparent border-b-gray-900"></div>
              </div>
              
              <UserDropdown />
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Click outside handlers */}
      {(showNotifications || showUserMenu) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => {
            setShowNotifications(false);
            setShowUserMenu(false);
          }}
        />
      )}
    </div>
  );
};

export default Layout;