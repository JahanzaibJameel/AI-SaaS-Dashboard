// components/layout/Header.tsx

'use client';

import { Search, Bell, User, Menu, Download, Sparkles } from 'lucide-react';
import ThemeCustomizer from './ThemeCustomizer';

interface HeaderProps {
  onMobileMenuToggle?: () => void;
}

export default function Header({ onMobileMenuToggle }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Section */}
          <div className="flex items-center gap-2 sm:gap-4 flex-1">
            {/* Mobile menu button */}
            <button
              onClick={onMobileMenuToggle}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-700 lg:hidden"
              aria-label="Toggle mobile menu"
              aria-expanded="false"
            >
              <Menu size={20} />
            </button>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-xs sm:max-w-sm md:max-w-md">
              <label htmlFor="header-search" className="sr-only">Search dashboard</label>
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} aria-hidden="true" />
              <input
                id="header-search"
                type="search"
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 text-sm"
                aria-label="Search dashboard content"
              />
            </div>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Theme Customizer */}
            <ThemeCustomizer />

            {/* Quick Actions - Hidden on small screens */}
            <div className="hidden lg:flex items-center gap-4 text-xs xl:text-sm">
              <div className="text-center">
                <p className="text-slate-500 dark:text-slate-400">Active Users</p>
                <p className="font-semibold text-slate-900 dark:text-white">1,234</p>
              </div>

              <div className="w-px h-6 xl:h-8 bg-slate-200 dark:bg-slate-600"></div>

              <div className="text-center">
                <p className="text-slate-500 dark:text-slate-400">API Calls</p>
                <p className="font-semibold text-slate-900 dark:text-white">45.2K</p>
              </div>
            </div>

            {/* Export Button - Hidden on small screens */}
            <button
              className="hidden md:flex items-center gap-2 px-3 xl:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
              aria-label="Export dashboard data"
            >
              <Download size={16} aria-hidden="true" />
              <span className="hidden xl:inline">Export</span>
            </button>

            {/* AI Assistant */}
            <button
              className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="Open AI assistant"
            >
              <Sparkles size={20} aria-hidden="true" />
            </button>

            {/* Notifications */}
            <button
              className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-700 rounded-lg transition-colors"
              aria-label="View notifications"
            >
              <Bell size={20} aria-hidden="true" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" aria-label="You have unread notifications"></span>
            </button>

            {/* User Menu */}
            <div className="flex items-center gap-2 xl:gap-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <User size={16} className="text-white" />
              </div>
              <div className="hidden xl:block">
                <p className="text-sm font-medium text-slate-900 dark:text-white">John Doe</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Admin</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}