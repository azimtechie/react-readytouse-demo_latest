/**
 * CSS utility functions for reading CSS variables and styling helpers
 */

/**
 * Gets a CSS variable value from the document root
 * @param variableName - The CSS variable name (e.g., '--color-primary')
 * @returns The CSS variable value as a string, or empty string if not found
 */
export const getCssVariable = (variableName: string): string => {
  const value = window.getComputedStyle(document.documentElement).getPropertyValue(variableName).trim();

  return value;
};

/**
 * Sets a CSS variable on the document root
 * @param variableName - The CSS variable name (e.g., '--color-primary')
 * @param value - The value to set
 */
export const setCssVariable = (variableName: string, value: string): void => {
  document.documentElement.style.setProperty(variableName, value);
};

/**
 * Removes a CSS variable from the document root
 * @param variableName - The CSS variable name to remove
 */
export const removeCssVariable = (variableName: string): void => {
  document.documentElement.style.removeProperty(variableName);
};

/**
 * Gets all custom CSS variables from the document root
 * @returns Object with CSS variable names as keys and values as values
 */
export const getAllCssVariables = (): Record<string, string> => {
  const styles = window.getComputedStyle(document.documentElement);
  const cssVariables: Record<string, string> = {};

  // Get all CSS custom properties (variables)
  for (let i = 0; i < styles.length; i++) {
    const property = styles.item(i);
    if (property.startsWith('--')) {
      cssVariables[property] = styles.getPropertyValue(property).trim();
    }
  }

  return cssVariables;
};
