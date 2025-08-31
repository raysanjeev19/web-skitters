'use client';
import '@/styles/globals.css';
import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { SessionProvider, useSession } from 'next-auth/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ThemeProvider } from '@/contexts/ThemeContext';
import TaskAssistant from "@/components/TaskAssistant";
// Loading component that prevents hydration issues
function LoadingSpinner() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null; // Return nothing on server-side
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="flex flex-col items-center gap-4">
        <div className="w-8 h-8 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-gray-600 text-sm">Loading...</p>
      </div>
    </div>
  );
}

// Inner component to access session
function LayoutContent({ children }) {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Show loading spinner while session is being fetched OR while mounting
  if (status === 'loading' || !mounted) {
    return <LoadingSpinner />;
  }
  
  // Routes where footer should be hidden
  const hideFooterRoutes = ['/signin', '/signup'];
  
  // Dashboard/authenticated routes where both navbar and footer should be hidden
  const dashboardRoutes = ['/dashboard', '/calendar', '/team', '/settings', '/admin', '/profile'];
  
  // Check if current route is a dashboard route
  const isDashboardRoute = dashboardRoutes.some(route => pathname.startsWith(route));
  
  // Hide navbar and footer if user is authenticated AND on dashboard routes
  const hideNavbarFooter = session && isDashboardRoute;
  
  // Hide footer on specific routes (signin/signup) or when navbar is hidden
  const shouldHideFooter = hideFooterRoutes.includes(pathname) || hideNavbarFooter;

  return (
    <>
      {/* Only show navbar if not hidden */}
      {!hideNavbarFooter && <Navbar />}
      
      <div className={hideNavbarFooter ? "pt-0" : "pt-0"}>
        {children}
      </div>
      
      {/* Only show footer if not hidden */}
      {!shouldHideFooter && <Footer />}
    </>
  );
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
       
        <meta name="description" content="A modern task management application built with Next.js" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body suppressHydrationWarning>
        <SessionProvider>
          <ThemeProvider>
            <LayoutContent>
              {children}
                          <TaskAssistant />
            </LayoutContent>
          </ThemeProvider>
        </SessionProvider>
   
      </body>
    </html>
  );
}