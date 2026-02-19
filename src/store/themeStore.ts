import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeVariant = 'default' | 'blue' | 'green' | 'purple' | 'orange' | 'rose' | 'slate';

export interface ThemeConfig {
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  borderColor: string;
}

export const themeVariants: Record<ThemeVariant, ThemeConfig> = {
  default: {
    name: 'Default',
    primaryColor: '#3B82F6',
    secondaryColor: '#8B5CF6',
    accentColor: '#10B981',
    backgroundColor: '#ffffff',
    surfaceColor: '#f8fafc',
    textColor: '#1e293b',
    borderColor: '#e2e8f0',
  },
  blue: {
    name: 'Ocean Blue',
    primaryColor: '#0EA5E9',
    secondaryColor: '#0284C7',
    accentColor: '#06B6D4',
    backgroundColor: '#ffffff',
    surfaceColor: '#f0f9ff',
    textColor: '#0c4a6e',
    borderColor: '#bae6fd',
  },
  green: {
    name: 'Forest Green',
    primaryColor: '#059669',
    secondaryColor: '#047857',
    accentColor: '#10B981',
    backgroundColor: '#ffffff',
    surfaceColor: '#f0fdf4',
    textColor: '#14532d',
    borderColor: '#bbf7d0',
  },
  purple: {
    name: 'Royal Purple',
    primaryColor: '#8B5CF6',
    secondaryColor: '#7C3AED',
    accentColor: '#A855F7',
    backgroundColor: '#ffffff',
    surfaceColor: '#faf5ff',
    textColor: '#581c87',
    borderColor: '#d8b4fe',
  },
  orange: {
    name: 'Sunset Orange',
    primaryColor: '#EA580C',
    secondaryColor: '#C2410C',
    accentColor: '#F97316',
    backgroundColor: '#ffffff',
    surfaceColor: '#fff7ed',
    textColor: '#9a3412',
    borderColor: '#fed7aa',
  },
  rose: {
    name: 'Cherry Rose',
    primaryColor: '#E11D48',
    secondaryColor: '#BE123C',
    accentColor: '#F43F5E',
    backgroundColor: '#ffffff',
    surfaceColor: '#fdf2f8',
    textColor: '#881337',
    borderColor: '#fbcfe8',
  },
  slate: {
    name: 'Modern Slate',
    primaryColor: '#475569',
    secondaryColor: '#334155',
    accentColor: '#64748B',
    backgroundColor: '#ffffff',
    surfaceColor: '#f8fafc',
    textColor: '#1e293b',
    borderColor: '#e2e8f0',
  },
};

interface ThemeState {
  // Theme
  theme: 'light' | 'dark' | 'system';
  themeVariant: ThemeVariant;
  customPrimaryColor: string;
  customSecondaryColor: string;
  customAccentColor: string;

  // UI Preferences
  sidebarCollapsed: boolean;
  density: 'compact' | 'comfortable' | 'spacious';
  animationsEnabled: boolean;
  fontSize: 'small' | 'medium' | 'large';

  // Dashboard Layout
  dashboardWidgets: string[];
  widgetLayout: Record<string, { x: number; y: number; w: number; h: number }>;

  // Actions
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setThemeVariant: (variant: ThemeVariant) => void;
  setCustomPrimaryColor: (color: string) => void;
  setCustomSecondaryColor: (color: string) => void;
  setCustomAccentColor: (color: string) => void;
  toggleSidebar: () => void;
  setDensity: (density: 'compact' | 'comfortable' | 'spacious') => void;
  toggleAnimations: () => void;
  setFontSize: (size: 'small' | 'medium' | 'large') => void;
  updateWidgetLayout: (layout: Record<string, { x: number; y: number; w: number; h: number }>) => void;
  toggleWidget: (widgetId: string) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      themeVariant: 'default',
      customPrimaryColor: '#3B82F6',
      customSecondaryColor: '#8B5CF6',
      customAccentColor: '#10B981',

      sidebarCollapsed: false,
      density: 'comfortable',
      animationsEnabled: true,
      fontSize: 'medium',

      dashboardWidgets: ['stats', 'charts', 'activity', 'notifications', 'quick-actions'],
      widgetLayout: {},

      setTheme: (theme) => set({ theme }),
      setThemeVariant: (variant) => {
        const themeConfig = themeVariants[variant];
        set({
          themeVariant: variant,
          customPrimaryColor: themeConfig.primaryColor,
          customSecondaryColor: themeConfig.secondaryColor,
          customAccentColor: themeConfig.accentColor,
        });
      },
      setCustomPrimaryColor: (color) => set({ customPrimaryColor: color }),
      setCustomSecondaryColor: (color) => set({ customSecondaryColor: color }),
      setCustomAccentColor: (color) => set({ customAccentColor: color }),
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
      setDensity: (density) => set({ density }),
      toggleAnimations: () => set((state) => ({ animationsEnabled: !state.animationsEnabled })),
      setFontSize: (size) => set({ fontSize: size }),
      updateWidgetLayout: (layout) => set({ widgetLayout: layout }),
      toggleWidget: (widgetId) => set((state) => ({
        dashboardWidgets: state.dashboardWidgets.includes(widgetId)
          ? state.dashboardWidgets.filter(id => id !== widgetId)
          : [...state.dashboardWidgets, widgetId]
      })),
    }),
    {
      name: 'theme-storage',
      partialize: (state) => ({
        theme: state.theme,
        themeVariant: state.themeVariant,
        customPrimaryColor: state.customPrimaryColor,
        customSecondaryColor: state.customSecondaryColor,
        customAccentColor: state.customAccentColor,
        sidebarCollapsed: state.sidebarCollapsed,
        density: state.density,
        animationsEnabled: state.animationsEnabled,
        fontSize: state.fontSize,
        dashboardWidgets: state.dashboardWidgets,
        widgetLayout: state.widgetLayout,
      }),
    }
  )
);

// Utility function to get current theme configuration
export const getCurrentThemeConfig = (): ThemeConfig => {
  const state = useThemeStore.getState();
  if (state.themeVariant === 'default') {
    return {
      ...themeVariants.default,
      primaryColor: state.customPrimaryColor,
      secondaryColor: state.customSecondaryColor,
      accentColor: state.customAccentColor,
    };
  }
  return themeVariants[state.themeVariant];
};

// Utility function to get CSS variables based on current theme
export const getThemeVariables = () => {
  const config = getCurrentThemeConfig();

  return {
    '--primary': config.primaryColor,
    '--secondary': config.secondaryColor,
    '--accent': config.accentColor,
    '--background': config.backgroundColor,
    '--surface': config.surfaceColor,
    '--text': config.textColor,
    '--border': config.borderColor,
    '--primary-rgb': hexToRgb(config.primaryColor),
    '--secondary-rgb': hexToRgb(config.secondaryColor),
    '--accent-rgb': hexToRgb(config.accentColor),
  };
};

// Utility function to apply theme to document
export const applyTheme = () => {
  const config = getCurrentThemeConfig();
  const root = document.documentElement;

  // Apply CSS custom properties
  Object.entries({
    '--primary': config.primaryColor,
    '--secondary': config.secondaryColor,
    '--accent': config.accentColor,
    '--background': config.backgroundColor,
    '--surface': config.surfaceColor,
    '--text': config.textColor,
    '--border': config.borderColor,
    '--primary-rgb': hexToRgb(config.primaryColor),
    '--secondary-rgb': hexToRgb(config.secondaryColor),
    '--accent-rgb': hexToRgb(config.accentColor),
  }).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });

  // Apply theme class to document
  const { theme } = useThemeStore.getState();
  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', isDark);
};

function hexToRgb(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : '59, 130, 246'; // Default blue
}