'use client';

import { ReactNode, useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import { useThemeStore } from '@/store/themeStore';
import { cn } from '@/lib/utils';
import LoadingSpinner from '@/components/ui/LoadingSpinner';

interface LayoutWrapperProps {
  children: ReactNode;
  fullWidth?: boolean;
  noPadding?: boolean;
  showSidebar?: boolean;
  showHeader?: boolean;
  loading?: boolean;
}

export default function LayoutWrapper({
  children,
  fullWidth = false,
  noPadding = false,
  showSidebar = true,
  showHeader = true,
  loading = false,
}: LayoutWrapperProps) {
  const { sidebarCollapsed, animationsEnabled } = useThemeStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    // Apply theme on mount and when theme changes
    const { applyTheme } = require('@/store/themeStore');
    applyTheme();

    // Listen for theme changes
    const unsubscribe = useThemeStore.subscribe(() => {
      applyTheme();
    });

    return unsubscribe;
  }, []);

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <LoadingSpinner />
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn(
      'min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50 relative overflow-hidden transition-all duration-300',
      animationsEnabled && 'animate-fadeIn'
    )}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.03'%3E%3Ccircle cx='30' cy='30' r='1.5'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-indigo-400/8 to-cyan-400/8 rounded-full blur-3xl animate-pulse delay-1000"></div>

      <div className="flex h-screen overflow-hidden relative z-10">
        {/* Sidebar */}
        {showSidebar && (
          <>
            <div className={cn(
              'hidden lg:block h-screen fixed left-0 top-0 z-40 transition-all duration-300',
              sidebarCollapsed ? 'w-20' : 'w-72'
            )}>
              <Sidebar />
            </div>

            {/* Mobile Sidebar Overlay */}
            {isMobileMenuOpen && (
              <div className="lg:hidden fixed inset-0 z-50">
                <div
                  className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                />
                <div className="absolute left-0 top-0 h-full w-72">
                  <Sidebar />
                </div>
              </div>
            )}
          </>
        )}

        {/* Main Content */}
        <div className={cn(
          'flex-1 flex flex-col overflow-hidden transition-all duration-300',
          showSidebar ? (sidebarCollapsed ? 'lg:ml-20' : 'lg:ml-72') : ''
        )}>
          {/* Header */}
          {showHeader && (
            <Header />
          )}

          {/* Main Content Area */}
          <main className={cn(
            'flex-1 overflow-y-auto',
            !noPadding && 'p-6 lg:p-8',
            fullWidth && 'max-w-none'
          )}>
            {!fullWidth && (
              <div className={cn(
                'max-w-7xl mx-auto',
                !noPadding && 'space-y-8'
              )}>
                {children}
              </div>
            )}

            {fullWidth && children}
          </main>

          {/* Footer */}
          <footer className="border-t border-white/20 bg-white/60 backdrop-blur-xl py-6 px-8">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-gray-600">
                © {new Date().getFullYear()} AI Dashboard. All rights reserved.
              </div>
              <div className="flex items-center space-x-8">
                <a href="/privacy" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                  Privacy Policy
                </a>
                <a href="/terms" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                  Terms of Service
                </a>
                <a href="/support" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                  Support
                </a>
                <div className="text-sm text-gray-600 bg-gray-100/80 px-3 py-1 rounded-full">
                  v2.0.0 • production
                </div>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* Mobile Menu Button */}
      {showSidebar && (
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden fixed bottom-8 right-8 z-40 p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 active:scale-95"
        >
          <div className="flex items-center justify-center w-6 h-6">
            {isMobileMenuOpen ? (
              <span className="text-xl font-bold">×</span>
            ) : (
              <span className="text-xl font-bold">☰</span>
            )}
          </div>
        </button>
      )}

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-xl z-50 flex items-center justify-center">
          <div className="text-center">
            <LoadingSpinner />
            <p className="mt-4 text-gray-600">
              Loading content...
            </p>
          </div>
        </div>
      )}
    </div>
  );
}