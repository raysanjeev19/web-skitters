 'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Layout from '@/components/Layout';
import TaskDashboard from '@/components/TaskDashboard';
import TaskCalendar from '@/components/TaskCalendar';
import ProfilePage from '@/components/ProfilePage';
import AdminPanel from '@/components/AdminPanel';
import SettingsPage from '@/components/SettingsPage';
import AccountPage from '@/components/AccountPage';

const AuthenticatedApp = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [userTasks, setUserTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Redirect if not authenticated
  useEffect(() => {
    if (status === 'loading') return; // Still loading
    if (!session) {
      router.push('/signin');
      return;
    }
    setLoading(false);
  }, [session, status, router]);

  // Disabled tasks API call to prevent MongoDB errors
  useEffect(() => {
    if (session?.user?.id) {
      // fetchUserTasks(); // Commented out - causing MongoDB connection errors
    }
  }, [session]);

  const fetchUserTasks = async () => {
    try {
      // Temporarily disabled to avoid database issues
      console.log('Tasks API disabled - no database configured');
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const renderPage = () => {
    const userProps = {
      isDarkMode,
      currentUser: session?.user,
      userTasks,
      setUserTasks,
      fetchUserTasks
    };

    switch (currentPage) {
      case 'dashboard':
        return <TaskDashboard {...userProps} />;
      case 'calendar':
        return <TaskCalendar {...userProps} />;
      case 'profile':
        return <ProfilePage {...userProps} />;
      case 'admin':
        if (session?.user?.role === 'admin') {
          return <AdminPanel {...userProps} />;
        } else {
          return (
            <div className="p-8 text-center" style={{ color: isDarkMode ? '#94a3b8' : '#64748b' }}>
              <h2 className="text-xl font-bold mb-4">Access Denied</h2>
              <p>You don't have permission to access the admin panel.</p>
            </div>
          );
        }
      case 'team':
        return (
          <div className="p-8 text-center" style={{ color: isDarkMode ? '#94a3b8' : '#64748b' }}>
            <h2 className="text-xl font-bold mb-4">Team Management</h2>
            <p>Team collaboration features coming soon...</p>
          </div>
        );
        case 'settings':
  return <AccountPage {...userProps} />;
     
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!session) {
    return null;
  }

  return (
    <Layout
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      isDarkMode={isDarkMode}
      setIsDarkMode={setIsDarkMode}
      currentUser={session.user}
    >
      {renderPage()}
    </Layout>
  );
};

export default AuthenticatedApp;