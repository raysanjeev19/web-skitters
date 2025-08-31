'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  User, 
  Mail, 
  Lock, 
  UserCheck, 
  Trash2, 
  LogOut,
  FileText,
  Shield,
  AlertTriangle
} from 'lucide-react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';

const AccountPage = ({ isDarkMode, currentUser }) => {
  const { data: session } = useSession();
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const theme = {
    light: {
      bg: '#f8fafc',
      cardBg: '#ffffff',
      text: '#1e293b',
      textSecondary: '#64748b',
      border: '#e2e8f0',
      accent: '#3b82f6',
      hover: '#f1f5f9',
      danger: '#ef4444',
      warning: '#f59e0b'
    },
    dark: {
      bg: '#0f172a',
      cardBg: '#1e293b',
      text: '#f8fafc',
      textSecondary: '#94a3b8',
      border: '#334155',
      accent: '#3b82f6',
      hover: '#334155',
      danger: '#ef4444',
      warning: '#f59e0b'
    }
  };

  const currentTheme = isDarkMode ? theme.dark : theme.light;

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await signOut({ redirect: false });
      router.push('/signin');
    } catch (error) {
      console.error('Logout error:', error);
      setIsLoggingOut(false);
    }
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      // Simulate account deletion
      await new Promise(resolve => setTimeout(resolve, 2000));
      alert('Account deletion would happen here. This is a demo.');
      setIsDeleting(false);
      setShowDeleteModal(false);
    } catch (error) {
      console.error('Delete error:', error);
      setIsDeleting(false);
    }
  };

  const ConfirmModal = ({ show, onClose, onConfirm, title, description, confirmText, icon: Icon, isLoading, type = "warning" }) => (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => !isLoading && onClose()}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="rounded-2xl p-6 w-full max-w-md border"
            style={{ 
              backgroundColor: currentTheme.cardBg, 
              borderColor: currentTheme.border
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center" 
                   style={{ backgroundColor: currentTheme[type] + '20' }}>
                <Icon className="w-8 h-8" style={{ color: currentTheme[type] }} />
              </div>
              <h3 className="text-xl font-bold mb-3" style={{ color: currentTheme.text }}>
                {title}
              </h3>
              <p className="mb-6" style={{ color: currentTheme.textSecondary }}>
                {description}
              </p>
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  disabled={isLoading}
                  className="flex-1 py-3 rounded-lg border font-medium transition-all"
                  style={{ borderColor: currentTheme.border, color: currentTheme.text }}
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onConfirm}
                  disabled={isLoading}
                  className="flex-1 py-3 rounded-lg text-white font-medium flex items-center justify-center gap-2 transition-all"
                  style={{ backgroundColor: currentTheme[type] }}
                >
                  {isLoading ? (
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    />
                  ) : (
                    <>
                      <Icon className="w-4 h-4" />
                      {confirmText}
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
    <div className="min-h-screen p-6" style={{ backgroundColor: currentTheme.bg }}>
      <div className="max-w-2xl mx-auto">
        
        {/* Account Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold mb-6" style={{ color: currentTheme.text }}>
            Account
          </h1>
          
          {/* User Profile Section */}
          <div className="rounded-2xl p-6 border mb-8" style={{ backgroundColor: currentTheme.cardBg, borderColor: currentTheme.border }}>
            <div className="flex items-center gap-4 mb-4">
              <div className="relative">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-2xl"
                  style={{ backgroundColor: currentTheme.accent }}
                >
                  {currentUser?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
                <div className="absolute -bottom-1 -right-1 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm px-2 py-1 rounded-md" style={{ backgroundColor: currentTheme.hover, color: currentTheme.textSecondary }}>
                    Owner
                  </span>
                </div>
                <h2 className="text-2xl font-bold" style={{ color: currentTheme.text }}>
                  {currentUser?.name || 'User Name'}
                </h2>
              </div>
            </div>
          </div>

          {/* Name and Email Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: currentTheme.text }}>
                Name
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={currentUser?.name || 'User Name'}
                  readOnly
                  className="w-full p-4 rounded-xl border bg-transparent focus:outline-none"
                  style={{
                    borderColor: currentTheme.border,
                    color: currentTheme.text,
                    backgroundColor: currentTheme.cardBg
                  }}
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-2" style={{ color: currentTheme.text }}>
                Email
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={currentUser?.email || 'user@example.com'}
                  readOnly
                  className="w-full p-4 pr-12 rounded-xl border bg-transparent focus:outline-none"
                  style={{
                    borderColor: currentTheme.border,
                    color: currentTheme.text,
                    backgroundColor: currentTheme.cardBg
                  }}
                />
                <Lock className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: currentTheme.textSecondary }} />
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-6 rounded-xl border text-left transition-all duration-200"
              style={{ 
                backgroundColor: currentTheme.cardBg, 
                borderColor: currentTheme.border,
                ':hover': { backgroundColor: currentTheme.hover }
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <Lock className="w-5 h-5" style={{ color: currentTheme.textSecondary }} />
              </div>
              <h3 className="font-bold text-lg mb-1" style={{ color: currentTheme.text }}>
                Change password
              </h3>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="p-6 rounded-xl border text-left transition-all duration-200"
              style={{ 
                backgroundColor: currentTheme.cardBg, 
                borderColor: currentTheme.border
              }}
            >
              <div className="flex items-center gap-3 mb-2">
                <UserCheck className="w-5 h-5" style={{ color: currentTheme.textSecondary }} />
              </div>
              <h3 className="font-bold text-lg mb-1" style={{ color: currentTheme.text }}>
                Transfer ownership
              </h3>
            </motion.button>
          </div>

          {/* Delete Account Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl p-6 border mb-8"
            style={{ 
              backgroundColor: currentTheme.cardBg, 
              borderColor: currentTheme.border
            }}
          >
            <div className="flex items-start gap-4">
              <Trash2 className="w-6 h-6 mt-1" style={{ color: currentTheme.danger }} />
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2" style={{ color: currentTheme.text }}>
                  Delete account
                </h3>
                <p className="text-sm mb-4" style={{ color: currentTheme.textSecondary }}>
                  Contact our <span style={{ color: currentTheme.accent }}>support team</span> to process the deletion of your account.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowDeleteModal(true)}
                  className="px-4 py-2 rounded-lg text-white font-medium text-sm transition-all"
                  style={{ backgroundColor: currentTheme.danger }}
                >
                  Delete Account
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Sign Out Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl p-6 border"
            style={{ 
              backgroundColor: currentTheme.cardBg, 
              borderColor: currentTheme.border
            }}
          >
            <div className="flex items-start gap-4">
              <LogOut className="w-6 h-6 mt-1" style={{ color: currentTheme.warning }} />
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-2" style={{ color: currentTheme.text }}>
                  Sign Out
                </h3>
                <p className="text-sm mb-4" style={{ color: currentTheme.textSecondary }}>
                  Sign out of your account on this device. You can sign back in anytime.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowLogoutModal(true)}
                  className="px-4 py-2 rounded-lg text-white font-medium text-sm transition-all"
                  style={{ backgroundColor: currentTheme.warning }}
                >
                  Sign Out
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Tutorials Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold mb-6" style={{ color: currentTheme.text }}>
              Tutorials
            </h2>
            
            <motion.div
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-xl p-6 border cursor-pointer transition-all duration-200"
              style={{ 
                backgroundColor: currentTheme.cardBg, 
                borderColor: currentTheme.border
              }}
            >
              <div className="flex items-start gap-4">
                <FileText className="w-6 h-6 mt-1" style={{ color: currentTheme.textSecondary }} />
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-2" style={{ color: currentTheme.text }}>
                    API documentation
                  </h3>
                  <p className="text-sm" style={{ color: currentTheme.textSecondary }}>
                    Dive into the developer documentation to build your integrations.
                  </p>
                </div>
                <div className="w-6 h-6 rounded border flex items-center justify-center" style={{ borderColor: currentTheme.border }}>
                  <span className="text-xs" style={{ color: currentTheme.textSecondary }}>↗</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Modals */}
      <ConfirmModal
        show={showLogoutModal}
        onClose={() => setShowLogoutModal(false)}
        onConfirm={handleLogout}
        title="Sign Out"
        description="Are you sure you want to sign out of your account?"
        confirmText="Sign Out"
        icon={LogOut}
        isLoading={isLoggingOut}
        type="warning"
      />

      <ConfirmModal
        show={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={handleDeleteAccount}
        title="Delete Account"
        description="This action cannot be undone. This will permanently delete your account and all associated data."
        confirmText="Delete Account"
        icon={Trash2}
        isLoading={isDeleting}
        type="danger"
      />
    </div>
  );
};

export default AccountPage;