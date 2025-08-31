'use client';

import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import DashboardSidebar from '@/components/DashboardSidebar';
import DashboardNavbar from '@/components/DashboardNavbar';
import TaskDashboard from '@/components/TaskDashboard';
import TaskCalendar from '@/components/TaskCalendar';
import AdminPanel from '@/components/AdminPanel';

const AuthenticatedApp = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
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

  // Fetch user-specific tasks
  useEffect(() => {
    if (session?.user?.id) {
      fetchUserTasks();
    }
  }, [session]);

  const fetchUserTasks = async () => {
    try {
      const response = await fetch(`/api/tasks?userId=${session.user.id}`);
      if (response.ok) {
        const data = await response.json();
        setUserTasks(data.tasks || []);
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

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
      case 'admin':
        // Only show admin panel if user is admin
        if (session?.user?.role === 'admin') {
          return <AdminPanel {...userProps} />;
        } else {
          return (
            <div className="p-8 text-center" style={{ color: currentTheme.textSecondary }}>
              <h2 className="text-xl font-bold mb-4" style={{ color: currentTheme.text }}>
                Access Denied
              </h2>
              <p>You don't have permission to access the admin panel.</p>
            </div>
          );
        }
      case 'team':
        return (
          <div className="p-8 text-center" style={{ color: currentTheme.textSecondary }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: currentTheme.text }}>
              Team Management
            </h2>
            <p>Team collaboration features coming soon...</p>
          </div>
        );
      case 'settings':
        return (
          <div className="p-8 text-center" style={{ color: currentTheme.textSecondary }}>
            <h2 className="text-xl font-bold mb-4" style={{ color: currentTheme.text }}>
              Settings
            </h2>
            <p>Application settings and preferences coming soon...</p>
          </div>
        );
      default:
        return <TaskDashboard {...userProps} />;
    }
  };

  // Show loading spinner
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: currentTheme.bg }}>
        <div className="flex flex-col items-center gap-4">
          <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="text-sm" style={{ color: currentTheme.textSecondary }}>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Don't render if no session
  if (!session) {
    return null;
  }

  return (
    <div className={`flex h-screen ${isDarkMode ? 'dark' : ''}`} style={{ backgroundColor: currentTheme.bg }}>
      {/* Sidebar Component */}
      <DashboardSidebar
        isOpen={sidebarOpen}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        currentUser={session?.user}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar Component */}
        <DashboardNavbar
          sidebarOpen={sidebarOpen}
          toggleSidebar={toggleSidebar}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          currentUser={session?.user}
          isDarkMode={isDarkMode}
        />

        {/* Page Content */}
        <main className="flex-1 overflow-auto" style={{ backgroundColor: currentTheme.bg }}>
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default AuthenticatedApp;