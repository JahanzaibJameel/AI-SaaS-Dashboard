'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Palette,
  Check,
  Sun,
  Moon,
  Monitor,
  Settings,
  Type,
  Grid,
  Eye,
} from 'lucide-react';
import { useThemeStore, themeVariants, ThemeVariant } from '@/store/themeStore';

interface ThemeCustomizerProps {
  className?: string;
}

export default function ThemeCustomizer({ className = '' }: ThemeCustomizerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const {
    theme,
    themeVariant,
    customPrimaryColor,
    customSecondaryColor,
    customAccentColor,
    density,
    fontSize,
    animationsEnabled,
    setTheme,
    setThemeVariant,
    setCustomPrimaryColor,
    setCustomSecondaryColor,
    setCustomAccentColor,
    setDensity,
    setFontSize,
    toggleAnimations,
  } = useThemeStore();

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    setTheme(newTheme);
  };

  const handleThemeVariantChange = (variant: ThemeVariant) => {
    setThemeVariant(variant);
  };

  const handleCustomColorChange = (type: 'primary' | 'secondary' | 'accent', color: string) => {
    switch (type) {
      case 'primary':
        setCustomPrimaryColor(color);
        break;
      case 'secondary':
        setCustomSecondaryColor(color);
        break;
      case 'accent':
        setCustomAccentColor(color);
        break;
    }
  };

  return (
    <div className={`relative ${className}`}>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-sm hover:shadow-md transition-shadow"
        aria-label="Open theme customizer"
        aria-expanded={isOpen}
      >
        <Palette className="w-4 h-4 text-gray-600 dark:text-gray-400" />
        <span className="text-sm font-medium text-gray-900 dark:text-white">Customize</span>
      </motion.button>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50"
          role="dialog"
          aria-label="Theme customizer"
        >
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <h3 className="font-semibold text-gray-900 dark:text-white flex items-center space-x-2">
              <Settings className="w-4 h-4" />
              <span>Theme Settings</span>
            </h3>
          </div>

          <div className="p-4 space-y-6 max-h-96 overflow-y-auto">
            {/* Theme Mode */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Theme Mode
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: 'light', label: 'Light', icon: Sun },
                  { value: 'dark', label: 'Dark', icon: Moon },
                  { value: 'system', label: 'System', icon: Monitor },
                ].map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    onClick={() => handleThemeChange(value as 'light' | 'dark' | 'system')}
                    className={`flex flex-col items-center space-y-2 p-3 rounded-lg border transition-colors ${
                      theme === value
                        ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-xs font-medium">{label}</span>
                    {theme === value && <Check className="w-3 h-3" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Variants */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Color Themes
              </label>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(themeVariants).map(([key, config]) => (
                  <button
                    key={key}
                    onClick={() => handleThemeVariantChange(key as ThemeVariant)}
                    className={`relative p-3 rounded-lg border transition-all ${
                      themeVariant === key
                        ? 'border-blue-500 ring-2 ring-blue-200 dark:ring-blue-800'
                        : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                    }`}
                  >
                    <div className="flex items-center space-x-2 mb-2">
                      <div
                        className="w-4 h-4 rounded-full border border-gray-300 dark:border-gray-600"
                        style={{ backgroundColor: config.primaryColor }}
                      />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {config.name}
                      </span>
                    </div>
                    <div className="flex space-x-1">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: config.primaryColor }}
                      />
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: config.secondaryColor }}
                      />
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: config.accentColor }}
                      />
                    </div>
                    {themeVariant === key && (
                      <Check className="absolute top-2 right-2 w-4 h-4 text-blue-600 dark:text-blue-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Colors */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Custom Colors
              </label>
              <div className="space-y-3">
                {[
                  { key: 'primary', label: 'Primary', value: customPrimaryColor },
                  { key: 'secondary', label: 'Secondary', value: customSecondaryColor },
                  { key: 'accent', label: 'Accent', value: customAccentColor },
                ].map(({ key, label, value }) => (
                  <div key={key} className="flex items-center space-x-3">
                    <label className="text-sm text-gray-600 dark:text-gray-400 w-16">
                      {label}
                    </label>
                    <input
                      type="color"
                      value={value}
                      onChange={(e) => handleCustomColorChange(key as 'primary' | 'secondary' | 'accent', e.target.value)}
                      className="w-8 h-8 rounded border border-gray-300 dark:border-gray-600 cursor-pointer"
                      aria-label={`Choose ${label.toLowerCase()} color`}
                    />
                    <span className="text-xs font-mono text-gray-500 dark:text-gray-400">
                      {value.toUpperCase()}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Layout Options */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center space-x-2">
                <Grid className="w-4 h-4" />
                <span>Layout</span>
              </label>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Density
                  </label>
                  <select
                    value={density}
                    onChange={(e) => setDensity(e.target.value as 'compact' | 'comfortable' | 'spacious')}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm"
                  >
                    <option value="compact">Compact</option>
                    <option value="comfortable">Comfortable</option>
                    <option value="spacious">Spacious</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Font Size
                  </label>
                  <select
                    value={fontSize}
                    onChange={(e) => setFontSize(e.target.value as 'small' | 'medium' | 'large')}
                    className="w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg text-sm"
                  >
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Accessibility */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3 flex items-center space-x-2">
                <Eye className="w-4 h-4" />
                <span>Accessibility</span>
              </label>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Animations
                </span>
                <button
                  onClick={toggleAnimations}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    animationsEnabled ? 'bg-blue-600' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                  aria-label={animationsEnabled ? 'Disable animations' : 'Enable animations'}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      animationsEnabled ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setIsOpen(false)}
              className="w-full px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Close
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}