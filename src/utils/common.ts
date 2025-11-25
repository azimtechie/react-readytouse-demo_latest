/**
 * General utility functions for common operations
 */

/**
 * Delays execution for a specified amount of time
 * @param ms - Milliseconds to delay
 * @returns Promise that resolves after the delay
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise((resolve) => setTimeout(resolve, ms));
};

/**
 * Debounces a function call
 * @param func - Function to debounce
 * @param wait - Wait time in milliseconds
 * @returns Debounced function
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(func: T, wait: number): ((...args: Parameters<T>) => void) => {
  let timeout: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttles a function call
 * @param func - Function to throttle
 * @param limit - Time limit in milliseconds
 * @returns Throttled function
 */
export const throttle = <T extends (...args: unknown[]) => unknown>(func: T, limit: number): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Safely parses JSON with error handling
 * @param jsonString - JSON string to parse
 * @param fallback - Fallback value if parsing fails
 * @returns Parsed object or fallback
 */
export const safeJsonParse = <T = unknown>(jsonString: string, fallback: T): T => {
  try {
    return JSON.parse(jsonString);
  } catch {
    return fallback;
  }
};

/**
 * Capitalizes the first letter of a string
 * @param str - String to capitalize
 * @returns Capitalized string
 */
export const capitalize = (str: string): string => {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Formats a number as currency
 * @param amount - Amount to format
 * @param currency - Currency code (default: 'USD')
 * @param locale - Locale for formatting (default: 'en-US')
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number, currency: string = 'USD', locale: string = 'en-US'): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
};

/**
 * Formats a date to a readable string
 * @param date - Date to format
 * @param options - Intl.DateTimeFormat options
 * @returns Formatted date string
 */
export const formatDate = (
  date: Date | string | number,
  options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  },
): string => {
  const dateObj = new Date(date);
  return dateObj.toLocaleDateString('en-US', options);
};

/**
 * Formats a date to a relative time string (e.g., "2 minutes ago", "1 hour ago")
 * @param date - Date to format
 * @returns Relative time string
 */
export const formatRelativeTime = (date: Date | string): string => {
  const now = new Date();
  const past = new Date(date);
  const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return 'just now';
  }

  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  }

  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  }

  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  }

  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
  }

  const diffInYears = Math.floor(diffInMonths / 12);
  return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`;
};

/**
 * Checks if a value is empty (null, undefined, empty string, empty array, empty object)
 * @param value - Value to check
 * @returns True if empty, false otherwise
 */
export const isEmpty = (value: unknown): boolean => {
  if (value == null) return true;
  if (typeof value === 'string') return value.trim() === '';
  if (Array.isArray(value)) return value.length === 0;
  if (typeof value === 'object') return Object.keys(value).length === 0;
  return false;
};

/**
 * Clamps a number between min and max values
 * @param num - Number to clamp
 * @param min - Minimum value
 * @param max - Maximum value
 * @returns Clamped number
 */
export const clamp = (num: number, min: number, max: number): number => {
  return Math.min(Math.max(num, min), max);
};

/**
 * Converts a string to kebab-case
 * @param str - String to convert
 * @returns kebab-case string
 */
export const toKebabCase = (str: string): string => {
  return str
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/\s+/g, '-')
    .toLowerCase();
};

/**
 * Converts a string to camelCase
 * @param str - String to convert
 * @returns camelCase string
 */
export const toCamelCase = (str: string): string => {
  return str
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) => {
      return index === 0 ? word.toLowerCase() : word.toUpperCase();
    })
    .replace(/\s+/g, '');
};

/**
 * Generates placeholder text for form inputs
 * @param label - Label text to generate placeholder from
 * @param type - Type of placeholder ('Enter' or 'Select')
 * @returns Formatted placeholder string
 */
export const generatePlaceholder = (label: string, type: 'Enter' | 'Select' = 'Enter'): string => {
  const words = label.split(' ');
  const formattedWords = words.map((word, index) => (index === 0 ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : word.toLowerCase()));
  return `${type} ${formattedWords.join(' ')}`;
};

/**
 * Validation rules for form fields
 * Provides reusable validation configurations for Ant Design forms
 */
export const validationRules = {
  /**
   * Required field validation
   * @param message - Error message to display
   * @returns Validation rule object
   */
  required: (message: string) => ({required: true, message}),

  /**
   * Minimum length validation
   * @param min - Minimum length required
   * @param message - Error message to display
   * @returns Validation rule object
   */
  minLength: (min: number, message: string) => ({min, message}),

  /**
   * Maximum length validation
   * @param max - Maximum length allowed
   * @param message - Error message to display
   * @returns Validation rule object
   */
  maxLength: (max: number, message: string) => ({max, message}),

  /**
   * Number type validation
   * @param message - Error message to display
   * @returns Validation rule object
   */
  number: (message: string) => ({type: 'number' as const, message}),

  /**
   * Email validation
   * @param message - Error message to display
   * @returns Validation rule object
   */
  email: (message: string) => ({type: 'email' as const, message}),

  /**
   * URL validation
   * @param message - Error message to display
   * @returns Validation rule object
   */
  url: (message: string) => ({type: 'url' as const, message}),

  /**
   * Pattern validation using regex
   * @param pattern - Regular expression pattern
   * @param message - Error message to display
   * @returns Validation rule object
   */
  pattern: (pattern: RegExp, message: string) => ({pattern, message}),

  /**
   * Custom validator function
   * @param validator - Custom validation function
   * @returns Validation rule object
   */
  custom: (validator: (rule: unknown, value: unknown) => Promise<void>) => ({validator}),
};

/**
 * Combines multiple class names, filtering out falsy values
 *
 * @param classes - Array of class names (can include null, undefined, or false)
 * @returns Combined class name string
 *
 * @example
 * ```tsx
 * const className = cn(
 *   'base-class',
 *   isActive && 'active',
 *   isDisabled && 'disabled',
 *   customClass
 * );
 * ```
 */
export const cn = (...classes: (string | null | undefined | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

/**
 * Toggles a class name based on a condition
 *
 * @param baseClasses - Base class names
 * @param conditionalClass - Class to toggle
 * @param condition - Whether to include the conditional class
 * @returns Combined class name string
 */
export const toggleClass = (baseClasses: string, conditionalClass: string, condition: boolean): string => {
  return condition ? `${baseClasses} ${conditionalClass}`.trim() : baseClasses;
};
