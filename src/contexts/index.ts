/**
 * Context providers and hooks index
 * Export all context-related functionality from here for clean imports
 */

// Notification context
export { NotificationContext, NotificationProvider, useNotification } from './notification';
export type { NotificationApi } from './notification';

export { AuthContext, AuthProvider, useAuth } from './auth';

// Search context
export { SearchContext, SearchProvider, useSearch } from './search';
export type { SearchContextType } from './search';

// Theme context
export { ThemeContext, ThemeProvider, useTheme } from './theme';
export type { ThemeContextType, ThemeMode } from './theme';

// You can add more context exports here as the project grows
// export * from './auth';
// export * from './permission';
