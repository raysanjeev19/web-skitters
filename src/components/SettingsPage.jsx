'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Bell, 
  Moon, 
  Sun, 
  Globe, 
  Shield, 
  Key, 
  Download, 
  Trash2, 
  LogOut,
  ChevronRight,
  Check,
  X,
  AlertTriangle,
  Settings as SettingsIcon
} from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const SettingsPage = ({ isDarkMode, currentUser }) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [profileData, setProfileData] = useState(null);
  
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: false,
      desktop: true,
      taskReminders: true,
      weeklyReports: false
    },
    privacy: {
      profileVisibility: 'team',
      activityStatus: true,
      dataCollection: false
    },
    preferences: {
      language: 'en',
      timezone: 'Asia/Kolkata',
      dateFormat: 'DD/MM/YYYY',
      theme: isDarkMode ? 'dark' : 'light'
    }
  });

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
      cardBg: '#ffffff',       // Cards background
      text: '#111827',         // Dark text for light mode
      textSecondary: '#6b7280',
      border: '#d1fae5',
      accent: '#22c55e',       // Buttons, models, tabs, shadows
      sidebar: '#10b981',      // Sidebar
      topBar: '#15803d',       // Top bar
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      hover: '#f0fdf4'
    },
    dark: {
      bg: '#1f2937',           // Rest screen
      cardBg: '#374151',       // Cards background - darker for contrast
      text: '#f9fafb',         // Light text for dark mode
      textSecondary: '#d1d5db',
      border: '#4b5563',
      accent: '#312e81',       // Buttons, models, tabs
      sidebar: '#10b981',      // Sidebar
      topBar: '#22c55e',       // Top bar
      success: '#10b981',
      warning: '#f59e0b',
      danger: '#ef4444',
      hover: '#4b5563'
    }
  };

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      // Clear profile data on logout
      localStorage.removeItem('profileImage');
      localStorage.removeItem('profileData');
      setProfileImage(null);
      setProfileData(null);
      
      await signOut({ redirect: false });
      router.push('/signin');
    } catch (error) {
      console.error('Logout error:', error);
      setIsLoggingOut(false);
    }
  };

  const updateSetting = (category, key, value) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value
      }
    }));
  };

  // Get current user display data
  const getUserDisplayName = () => {
    if (profileData?.firstName && profileData?.lastName) {
      return `${profileData.firstName} ${profileData.lastName}`;
    }
    return currentUser?.name || 'User Name';
  };

  const getUserEmail = () => {
    return profileData?.email || currentUser?.email || 'user@example.com';
  };

  const getUserInitials = () => {
    if (profileData?.firstName && profileData?.lastName) {
      return `${profileData.firstName.charAt(0)}${profileData.lastName.charAt(0)}`;
    }
    const name = currentUser?.name || currentUser?.email?.split('@')[0] || 'User';
    return name.charAt(0).toUpperCase();
  };

  const ToggleSwitch = ({ checked, onChange, disabled = false }) => (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={() => !disabled && onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
      }`}
      style={{ 
        backgroundColor: checked ? currentTheme.accent : currentTheme.border 
      }}
    >
      <motion.span
        animate={{ x: checked ? 20 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="inline-block h-4 w-4 transform rounded-full bg-white shadow-sm"
      />
    </motion.button>
  );

  const SettingCard = ({ title, children, icon: Icon }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl p-6 border font-['Poppins']"
      style={{ 
        backgroundColor: currentTheme.cardBg, 
        borderColor: currentTheme.border,
        boxShadow: isDarkMode ? '0 8px 25px rgba(49, 46, 129, 0.15)' : '0 8px 25px rgba(34, 197, 94, 0.15)'
      }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div 
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: currentTheme.accent + '20' }}
        >
          <Icon className="w-5 h-5" style={{ color: currentTheme.accent }} />
        </div>
        <h3 className="text-lg font-semibold font-['Poppins']" style={{ color: currentTheme.text }}>
          {title}
        </h3>
      </div>
      {children}
    </motion.div>
  );

  const LogoutModal = () => (
    <AnimatePresence>
      {showLogoutModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 font-['Poppins']"
          onClick={() => !isLoggingOut && setShowLogoutModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="rounded-2xl p-6 w-full max-w-md"
            style={{ 
              backgroundColor: isDarkMode ? '#312e81' : '#22c55e',
              boxShadow: isDarkMode ? '0 20px 25px rgba(49, 46, 129, 0.4)' : '0 20px 25px rgba(34, 197, 94, 0.4)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
                <LogOut className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-2 text-white font-['Poppins']">
                Sign Out
              </h3>
              <p className="text-sm mb-6 text-white/80 font-['Poppins']">
                Are you sure you want to sign out of your account?
              </p>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowLogoutModal(false)}
                  disabled={isLoggingOut}
                  className="flex-1 py-3 rounded-lg font-medium font-['Poppins']"
                  style={{ 
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: 'white'
                  }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="flex-1 py-3 rounded-lg font-medium flex items-center justify-center gap-2 font-['Poppins']"
                  style={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    color: 'white',
                    border: '1px solid rgba(255, 255, 255, 0.3)'
                  }}
                >
                  {isLoggingOut ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="min-h-screen p-6 font-['Poppins']" style={{ backgroundColor: currentTheme.bg }}>
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <SettingsIcon className="w-8 h-8" style={{ color: currentTheme.accent }} />
            <h1 className="text-3xl font-bold font-['Poppins']" style={{ color: currentTheme.text }}>
              Settings
            </h1>
          </div>
          <p className="text-lg font-['Poppins']" style={{ color: currentTheme.textSecondary }}>
            Manage your account preferences and application settings
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Account Settings with Profile Image */}
          <SettingCard title="Account" icon={User}>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: currentTheme.hover }}>
                <div className="flex items-center gap-4">
                  {/* Profile Image Display */}
                  {profileImage ? (
                    <img 
                      src={profileImage} 
                      alt="Profile" 
                      className="w-12 h-12 rounded-full object-cover border-2"
                      style={{ borderColor: currentTheme.accent + '40' }}
                      onError={() => {
                        console.error('Error loading settings profile image');
                        setProfileImage(null);
                      }}
                    />
                  ) : (
                    <div 
                      className="w-12 h-12 rounded-full flex items-center justify-center text-white font-medium font-['Poppins'] border-2"
                      style={{ 
                        backgroundColor: currentTheme.accent,
                        borderColor: currentTheme.accent + '40'
                      }}
                    >
                      {getUserInitials()}
                    </div>
                  )}
                  
                  <div>
                    <p className="font-medium font-['Poppins']" style={{ color: currentTheme.text }}>
                      {getUserDisplayName()}
                    </p>
                    <p className="text-sm font-['Poppins']" style={{ color: currentTheme.textSecondary }}>
                      {getUserEmail()}
                    </p>
                  </div>
                </div>
                
                <span className="text-xs px-2 py-1 rounded-full font-['Poppins']" style={{ 
                  backgroundColor: currentTheme.accent + '20',
                  color: currentTheme.accent
                }}>
                  {currentUser?.role || 'user'}
                </span>
              </div>
              
              <button className="w-full flex items-center justify-between p-3 rounded-lg transition-colors font-['Poppins']" style={{ 
                backgroundColor: 'transparent',
                ':hover': { backgroundColor: currentTheme.hover }
              }} onMouseEnter={(e) => e.target.style.backgroundColor = currentTheme.hover}
                 onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                <span style={{ color: currentTheme.text }}>Edit Profile</span>
                <ChevronRight className="w-4 h-4" style={{ color: currentTheme.textSecondary }} />
              </button>
              
              <button className="w-full flex items-center justify-between p-3 rounded-lg transition-colors font-['Poppins']" style={{ 
                backgroundColor: 'transparent'
              }} onMouseEnter={(e) => e.target.style.backgroundColor = currentTheme.hover}
                 onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}>
                <span style={{ color: currentTheme.text }}>Change Password</span>
                <ChevronRight className="w-4 h-4" style={{ color: currentTheme.textSecondary }} />
              </button>
            </div>
          </SettingCard>

          {/* Notifications */}
          <SettingCard title="Notifications" icon={Bell}>
            <div className="space-y-4">
              {Object.entries(settings.notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="capitalize font-['Poppins']" style={{ color: currentTheme.text }}>
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <ToggleSwitch
                    checked={value}
                    onChange={(checked) => updateSetting('notifications', key, checked)}
                  />
                </div>
              ))}
            </div>
          </SettingCard>

          {/* Preferences */}
          <SettingCard title="Preferences" icon={Globe}>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-['Poppins']" style={{ color: currentTheme.text }}>Language</span>
                <select 
                  value={settings.preferences.language}
                  onChange={(e) => updateSetting('preferences', 'language', e.target.value)}
                  className="px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:border-transparent text-sm font-['Poppins']"
                  style={{
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                    color: currentTheme.text
                  }}
                >
                  <option value="en">English</option>
                  <option value="hi">Hindi</option>
                  <option value="es">Spanish</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="font-['Poppins']" style={{ color: currentTheme.text }}>Timezone</span>
                <select 
                  value={settings.preferences.timezone}
                  onChange={(e) => updateSetting('preferences', 'timezone', e.target.value)}
                  className="px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:border-transparent text-sm font-['Poppins']"
                  style={{
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                    color: currentTheme.text
                  }}
                >
                  <option value="Asia/Kolkata">Asia/Kolkata</option>
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">America/New_York</option>
                </select>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="font-['Poppins']" style={{ color: currentTheme.text }}>Date Format</span>
                <select 
                  value={settings.preferences.dateFormat}
                  onChange={(e) => updateSetting('preferences', 'dateFormat', e.target.value)}
                  className="px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:border-transparent text-sm font-['Poppins']"
                  style={{
                    backgroundColor: currentTheme.bg,
                    borderColor: currentTheme.border,
                    color: currentTheme.text
                  }}
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </div>
            </div>
          </SettingCard>

          {/* Privacy & Security */}
          <SettingCard title="Privacy & Security" icon={Shield}>
            <div className="space-y-4">
              {Object.entries(settings.privacy).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="capitalize font-['Poppins']" style={{ color: currentTheme.text }}>
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  {typeof value === 'boolean' ? (
                    <ToggleSwitch
                      checked={value}
                      onChange={(checked) => updateSetting('privacy', key, checked)}
                    />
                  ) : (
                    <select 
                      value={value}
                      onChange={(e) => updateSetting('privacy', key, e.target.value)}
                      className="px-3 py-2 rounded-lg border text-sm font-['Poppins']"
                      style={{
                        backgroundColor: currentTheme.bg,
                        borderColor: currentTheme.border,
                        color: currentTheme.text
                      }}
                    >
                      <option value="public">Public</option>
                      <option value="team">Team Only</option>
                      <option value="private">Private</option>
                    </select>
                  )}
                </div>
              ))}
            </div>
          </SettingCard>

        </div>

        {/* Danger Zone */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 rounded-2xl p-6 border-2 font-['Poppins']"
          style={{ 
            backgroundColor: currentTheme.cardBg, 
            borderColor: currentTheme.danger + '30',
            boxShadow: isDarkMode ? '0 8px 25px rgba(239, 68, 68, 0.15)' : '0 8px 25px rgba(239, 68, 68, 0.15)'
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="w-6 h-6" style={{ color: currentTheme.danger }} />
            <h3 className="text-lg font-semibold font-['Poppins']" style={{ color: currentTheme.danger }}>
              Danger Zone
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowLogoutModal(true)}
              className="flex items-center gap-3 p-4 rounded-lg border-2 transition-all font-['Poppins']"
              style={{ 
                borderColor: currentTheme.warning,
                color: currentTheme.warning,
                backgroundColor: currentTheme.warning + '10'
              }}
            >
              <LogOut className="w-5 h-5" />
              <div className="text-left">
                <p className="font-medium font-['Poppins']">Sign Out</p>
                <p className="text-sm opacity-75 font-['Poppins']">Sign out of your account</p>
              </div>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowDeleteModal(true)}
              className="flex items-center gap-3 p-4 rounded-lg border-2 transition-all font-['Poppins']"
              style={{ 
                borderColor: currentTheme.danger,
                color: currentTheme.danger,
                backgroundColor: currentTheme.danger + '10'
              }}
            >
              <Trash2 className="w-5 h-5" />
              <div className="text-left">
                <p className="font-medium font-['Poppins']">Delete Account</p>
                <p className="text-sm opacity-75 font-['Poppins']">Permanently delete your account</p>
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Data Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 rounded-2xl p-6 border font-['Poppins']"
          style={{ 
            backgroundColor: currentTheme.cardBg, 
            borderColor: currentTheme.border,
            boxShadow: isDarkMode ? '0 8px 25px rgba(49, 46, 129, 0.15)' : '0 8px 25px rgba(34, 197, 94, 0.15)'
          }}
        >
          <h3 className="text-lg font-semibold mb-4 font-['Poppins']" style={{ color: currentTheme.text }}>
            Data Management
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-3 p-4 rounded-lg border transition-all font-['Poppins']"
              style={{ 
                borderColor: currentTheme.border,
                color: currentTheme.text,
                backgroundColor: currentTheme.hover
              }}
            >
              <Download className="w-5 h-5" />
              <div className="text-left">
                <p className="font-medium font-['Poppins']">Export Data</p>
                <p className="text-sm opacity-75 font-['Poppins']">Download your data as JSON</p>
              </div>
            </motion.button>
          </div>
        </motion.div>

      </div>

      <LogoutModal />
    </div>
  );
};

export default SettingsPage;