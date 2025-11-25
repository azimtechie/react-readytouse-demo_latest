/**
 * Utility functions index
 * Export all utility functions from here for clean imports
 */

// CSS utilities
export {getCssVariable, setCssVariable, removeCssVariable, getAllCssVariables} from './css';

// Common utilities
export {delay, debounce, throttle, safeJsonParse, capitalize, formatCurrency, formatDate, formatRelativeTime, isEmpty, clamp, toKebabCase, toCamelCase, generatePlaceholder, validationRules, cn, toggleClass} from './common';

// Hooks
export {useFormNavigationBlocker} from '../hooks/useFormNavigationBlocker';

// You can add more utility exports here as the project grows
// export * from './date';
// export * from './string';
// export * from './validation';
