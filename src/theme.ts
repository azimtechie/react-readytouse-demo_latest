/**
 * Dynamic Ant Design theme configuration
 * Reads CSS variables from index.css at runtime
 */

import { getCssVariable } from '@/utils';
import { theme as antTheme } from 'antd';
import type { ThemeConfig } from 'antd';

// color presets
export const getColor = () => ({
  /* Base Colors */

  baseWhite: getCssVariable('--color-base-white'),
  baseBlack: getCssVariable('--color-base-dark'),
  sidebarBg: getCssVariable('--color-sidebar-bg'),
  sidebarSubmenuBg: getCssVariable('--color-sidebar-submenu-bg'),

  /* Primary Theme Colors */
  primary: getCssVariable('--color-primary'),
  primaryHover: getCssVariable('--color-primary-hover'),

  /* Typography Colors */
  primaryFont: getCssVariable('--color-primary-font'),
  secondaryFont: getCssVariable('--color-secondary-font'),
  tertiaryFont: getCssVariable('--color-tertiary-font'),
  placeholderFont: getCssVariable('--color-placeholder-font'),
  disabledFont: getCssVariable('--color-disable-font'),

  /* UI Colors */
  colorStroke: getCssVariable('--color-stroke'),
  colorBorder: getCssVariable('--color-border'),
  colorDisableFill: getCssVariable('--color-disable-fill'),
  colorBackground: getCssVariable('--color-background'),
  colorCardBackground: getCssVariable('--color-card-background'),
  colorTableBackground: getCssVariable('--color-table-background'),

  /* Status Colors */
  danger: getCssVariable('--color-danger'),
  success: getCssVariable('--color-success'),
  warning: getCssVariable('--color-warning'),
  info: getCssVariable('--color-info'),

  /* Icon Colors */
  colorIconTheme: getCssVariable('--color-icon-theme'),
  colorIconPrimaryFont: getCssVariable('--color-icon-primary-font'),
  colorIconSecondaryFont: getCssVariable('--color-icon-secondary-font'),
  colorIconDisable: getCssVariable('--color-icon-disable'),
});

export const getTheme = (mode: 'light' | 'dark'): ThemeConfig => {
  const color = getColor();
  
  return {
    algorithm: mode === 'dark' ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
    token: {
      // Primary colors from our custom theme
      colorPrimary: color.primary,
      colorSuccess: color.success,
      colorWarning: color.warning,
      colorError: color.danger,
      colorInfo: color.info,

      // Typography colors
      colorText: color.primaryFont,
      colorTextSecondary: color.secondaryFont,
      colorTextTertiary: color.tertiaryFont,
      colorTextQuaternary: color.placeholderFont,
      colorTextDisabled: color.disabledFont,

      // Background colors
      colorBgBase: color.colorBackground,
      colorBgContainer: color.colorCardBackground,
      colorBgElevated: color.colorCardBackground,
      colorBgLayout: color.colorBackground,
      // colorBgSpotlight: color.colorTableBackground,

      // Border colors
      colorBorder: color.colorBorder,
      colorBorderSecondary: color.colorStroke,

      // Design tokens
      borderRadius: 6,
      fontFamily: '"Inter", sans-serif',
      controlHeight: 36,
      colorIcon: color.colorIconSecondaryFont,
      colorLink: color.primary,
      colorLinkHover: color.primaryHover,
    },
    components: {
      Table: {
        headerBg: color.colorTableBackground,
      },
      Form: {
        labelColor: color.secondaryFont,
        labelRequiredMarkColor: color.danger,
        verticalLabelPadding: '0 0 6px',
      },
      Layout: {
        siderBg: '#141414', // Hardcoded to match dark theme body background
        triggerBg: '#141414', // Hardcoded to match dark theme body background
        triggerColor: '#ffffff', // Hardcoded white
      },
      Menu: {
        darkItemBg: 'transparent',
        darkSubMenuItemBg: '#1a1d29', // Hardcoded to match light mode sidebar submenu bg
        darkItemSelectedBg: '#1570ef', // Hardcoded to match light mode primary
        darkItemSelectedColor: '#ffffff', // Hardcoded white
        darkItemHoverColor: '#ffffff', // Hardcoded white
        darkItemColor: '#717680',
        darkPopupBg: '#141414', // Hardcoded to match dark theme body background
        
        // Light theme overrides to match sidebar
        itemBg: 'transparent',
        subMenuItemBg: 'transparent',
      },
    },
  };
};

// Backward compatibility for existing code (will use light theme values initially)
export const color = getColor();
export const theme = getTheme('light');

export default theme;

