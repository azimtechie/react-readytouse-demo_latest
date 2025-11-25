import React, {useEffect} from 'react';
import {flushSync} from 'react-dom';
import {Layout, Button, Dropdown, Input, theme} from 'antd';
import {MenuFoldOutlined, MenuUnfoldOutlined, BellOutlined, UserOutlined, LogoutOutlined, SettingOutlined, SearchOutlined, DownOutlined, PlusOutlined, ProjectOutlined, MailOutlined, FileTextOutlined, TeamOutlined, SunOutlined, MoonOutlined} from '@ant-design/icons';
import {useAuth} from '@/contexts/auth';
import {useSearch, useTheme} from '@/contexts';
import {useMatches, useLocation, useNavigate} from 'react-router';
import type {RouteMetadata} from '@/routes';

const {Header} = Layout;

interface AppHeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  colorBgContainer: string;
}

export const AppHeader: React.FC<AppHeaderProps> = ({collapsed, onToggleCollapse, colorBgContainer}) => {
  const {user, logout} = useAuth();
  const {searchValue, setSearchValue, clearSearch} = useSearch();
  const {mode, toggleTheme} = useTheme();
  const matches = useMatches();
  const location = useLocation();
  const navigate = useNavigate();
  const {token} = theme.useToken();

  // Get search configuration from current route
  const currentRoute = matches[matches.length - 1];
  const routeMetadata = currentRoute?.handle as RouteMetadata | undefined;
  const isSearchable = routeMetadata?.isSearchable || false;
  const searchPlaceholder = routeMetadata?.searchPlaceholder || 'Search...';

  // Clear search when route changes
  useEffect(() => {
    clearSearch();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Check for Ctrl or Cmd key
      const isCtrlOrCmd = event.ctrlKey || event.metaKey;

      if (isCtrlOrCmd) {
        switch (event.key.toLowerCase()) {
          case 'p':
            event.preventDefault();
            navigate('/settings/profile');
            break;
          case 's':
            event.preventDefault();
            navigate('/settings');
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [navigate]);

  const handleLogout = () => {
    logout();
  };

  const quickAddMenuItems = [
    {
      key: 'project',
      icon: <ProjectOutlined />,
      label: 'New Project',
      onClick: () => navigate('/projects/add'),
    },
    {
      key: 'customer',
      icon: <TeamOutlined />,
      label: 'New Customer',
      onClick: () => navigate('/customers/add'),
    },
    {
      key: 'email-template',
      icon: <FileTextOutlined />,
      label: 'New Email Template',
      onClick: () => navigate('/email-templates/add'),
    },
    {
      key: 'email-configuration',
      icon: <MailOutlined />,
      label: 'New Email Configuration',
      onClick: () => navigate('/email-configuration/add'),
    },
    {
      key: 'email-markup',
      icon: <SettingOutlined />,
      label: 'New Email Markup',
      onClick: () => navigate('/email-markup-setup/add'),
    },
  ];

  const userMenuItems = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: 'Profile',
      extra: '⌘P',
      onClick: () => navigate('/settings/profile'),
    },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: 'Settings',
      extra: '⌘S',
      onClick: () => navigate('/settings'),
    },
    {
      type: 'divider' as const,
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: 'Logout',
      onClick: handleLogout,
    },
  ];

  const handleThemeToggle = (e: React.MouseEvent<HTMLElement>) => {
    // Fallback for browsers that don't support View Transitions
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (!(document as any).startViewTransition) {
      toggleTheme();
      return;
    }

    const x = e.clientX;
    const y = e.clientY;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const transition = (document as any).startViewTransition(() => {
      flushSync(() => {
        toggleTheme();
      });
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];

      // If switching to dark (current is light), we animate the old view (light) shrinking
      // If switching to light (current is dark), we animate the new view (light) expanding
      const isSwitchingToDark = mode === 'light';

      document.documentElement.animate(
        {
          clipPath: isSwitchingToDark ? [...clipPath].reverse() : clipPath,
        },
        {
          duration: 700,
          easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)', // easeInOutCubic
          pseudoElement: isSwitchingToDark
            ? '::view-transition-old(root)'
            : '::view-transition-new(root)',
        }
      );
    });
  };

  return (
    <Header
      style={{
        padding: '0 24px',
        background: colorBgContainer,
        borderBottom: `1px solid ${token.colorBorderSecondary}`,
      }}
      className="flex items-center justify-between"
    >
      {/* Left Section */}
      <div className="flex items-center ">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggleCollapse}
          className="flex items-center justify-center w-10 h-10 hover:bg-background/50"
          style={{
            fontSize: '16px',
          }}
        />

        {/* Dynamic Search - Only visible on searchable pages */}
        <div className="ml-4" style={{width: isSearchable ? '300px' : '0', transition: 'width 0.3s ease-in-out', overflow: 'hidden'}}>
          {isSearchable && <Input placeholder={searchPlaceholder} prefix={<SearchOutlined className="text-secondary-font/80" />} allowClear value={searchValue} onChange={(e) => setSearchValue(e.target.value)} className="rounded-lg" />}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        {/* Theme Toggle */}
        <Button type="text" icon={mode === 'dark' ? <SunOutlined /> : <MoonOutlined />} onClick={handleThemeToggle} className="flex items-center justify-center w-10 h-10 hover:bg-background/50" style={{fontSize: '18px'}} />

        {/* Notifications */}
        <Button type="text" icon={<BellOutlined />} className="flex items-center justify-center w-10 h-10 hover:bg-background/50" style={{fontSize: '18px'}} />

        {/* Quick Add Button with Dropdown */}
        <Dropdown menu={{items: quickAddMenuItems}} trigger={['click']} placement="bottomRight">
          <Button
            type="primary"
            icon={<PlusOutlined />}
            style={{
              fontSize: '16px',
            }}
          />
        </Dropdown>

        {/* User Profile */}
        <Dropdown menu={{items: userMenuItems}} trigger={['click']} placement="bottomRight">
          <div className="flex items-center gap-3 cursor-pointer" onClick={(e) => e.preventDefault()}>
            <div className="w-10 h-10 bg-background rounded-md flex items-center justify-center">
              <UserOutlined />
            </div>
            <div className="hidden sm:flex flex-col items-start">
              <span className="text-sm font-medium ">{user?.name}</span>
              <span className="text-xs text-secondary-font capitalize">{user?.role}</span>
            </div>
            <DownOutlined className="text-xs text-secondary-font" />
          </div>
        </Dropdown>
      </div>
    </Header>
  );
};


