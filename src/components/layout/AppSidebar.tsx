import React, { useRef } from 'react';
import { Layout, Menu } from 'antd';
import type { MenuProps } from 'antd';
import { DashboardOutlined, ProjectOutlined, MailOutlined, SettingOutlined, FileTextOutlined, MonitorOutlined, TeamOutlined } from '@ant-design/icons';
import { useNavigate, useLocation } from 'react-router';
import { FiPlusSquare } from 'react-icons/fi';

const { Sider } = Layout;

interface AppSidebarProps {
  collapsed: boolean;
}

// Constants moved outside component to prevent recreation
const ANIMATION_DURATION = 150;
const ROOT_SUBMENU_KEYS = [] as const;
const TEXT_SPLIT_THRESHOLD = 15;

// Component for label formatting
const FormattedLabel = ({ text, className = 'text-sm leading-tight' }: { text: string; className?: string }) => {
  if (text.length <= TEXT_SPLIT_THRESHOLD) {
    return <span className={className}>{text}</span>;
  }

  const words = text.split(' ');
  if (words.length < 2) {
    return <span className={className}>{text}</span>;
  }

  const midPoint = Math.ceil(words.length / 2);
  const firstLine = words.slice(0, midPoint).join(' ');
  const secondLine = words.slice(midPoint).join(' ');

  return (
    <div className="leading-tight">
      <div>{firstLine}</div>
      <div>{secondLine}</div>
    </div>
  );
};

// Menu item component
const MenuItemWithSuffix = ({ label, suffix, popup = false, itemPath, onSuffixClick, isSelected = false }: { label: string; suffix?: React.ReactNode; popup?: boolean; itemPath?: string; onSuffixClick?: (itemPath: string) => void; isSelected?: boolean }) => {
  const handleSuffixClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (itemPath && onSuffixClick) {
      onSuffixClick(itemPath);
    }
  };

  return (
    <div className={`flex items-center justify-between w-full ${popup ? 'min-w-[180px] px-2 py-1 bg-[#141414] text-white rounded-md' : ''}`} aria-label={label}>
      <div className="text-sm">
        <FormattedLabel text={label} />
      </div>
      {suffix && (
        <span
          className={`ml-2 cursor-pointer transition-all duration-200 ease-out ${isSelected ? 'text-white scale-110 hover:text-white hover:scale-125' : 'text-[#717680] hover:text-white hover:scale-110'}`}
          aria-hidden="true"
          onClick={handleSuffixClick}
          role="button"
          aria-label={`Add new ${label.toLowerCase()}`}
        >
          {suffix}
        </span>
      )}
    </div>
  );
};

// Collapsed menu item component
const CollapsedMenuItem = ({ icon, label, isSelected, itemPath, onSuffixClick }: { icon: React.ReactElement; label: string; isSelected: boolean; itemPath?: string; onSuffixClick?: (itemPath: string) => void }) => {
  const handleSuffixClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (itemPath && onSuffixClick) {
      onSuffixClick(itemPath);
    }
  };

  return (
    <div className="flex items-center justify-between w-full min-w-[200px] group hover:text-white transition-colors duration-200 ease-out" aria-label={label} aria-current={isSelected ? 'page' : undefined}>
      <div className="flex items-center">
        <span className="flex items-center justify-center w-4 h-4" aria-hidden="true">
          {icon}
        </span>
        <span className={`text-sm font-medium whitespace-nowrap ml-2 transition-colors duration-200 ease-out ${isSelected ? 'text-white' : 'text-[#717680]'} group-hover:text-white`}>{label}</span>
      </div>
      <FiPlusSquare
        className={`transition-all duration-200 ease-out text-lg ml-3 shrink-0 cursor-pointer ${isSelected ? 'text-white scale-110 hover:text-white hover:bg-[#1570ef] hover:shadow-lg hover:scale-125' : 'text-[#717680] hover:text-white hover:scale-110'}`}
        aria-hidden="true"
        onClick={handleSuffixClick}
        role="button"
        aria-label={`Add new ${label.toLowerCase()}`}
      />
    </div>
  );
};

export const AppSidebar = ({ collapsed }: AppSidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [openKeys, setOpenKeys] = React.useState<string[]>([]);
  const [isCollapseAnimationComplete, setIsCollapseAnimationComplete] = React.useState(!collapsed);

  // Ref to store timeout ID for cleanup
  const timeoutRef = useRef<number | null>(null);

  // Define all menu routes for lookup
  const ALL_MENU_ROUTES = React.useMemo(() => {
    const routes = ['/dashboard', '/projects', '/customers', '/email-templates', '/email-configuration', '/email-markup-setup', '/email-service-monitor'];
    return routes;
  }, []);

  // Selected keys based on current pathname - handle child routes dynamically
  const getSelectedKeys = (pathname: string): string[] => {
    // First check for exact match
    if (ALL_MENU_ROUTES.includes(pathname)) {
      return [pathname];
    }

    // Check for parent route match (child routes)
    // For routes like /email-configuration/add, return /email-configuration
    const segments = pathname.split('/').filter(Boolean);
    if (segments.length > 1) {
      // Try progressively shorter paths until we find a match
      for (let i = segments.length - 1; i > 0; i--) {
        const parentPath = '/' + segments.slice(0, i).join('/');
        if (ALL_MENU_ROUTES.includes(parentPath)) {
          return [parentPath];
        }
      }
    }

    return [pathname];
  };

  const selectedKeys = getSelectedKeys(location.pathname);

  // Handle collapse animation with proper cleanup
  React.useEffect(() => {
    // Clear any existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (collapsed) {
      timeoutRef.current = setTimeout(() => {
        setIsCollapseAnimationComplete(true);
      }, ANIMATION_DURATION);
    } else {
      setIsCollapseAnimationComplete(false);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [collapsed]);

  // Menu click handler
  const handleMenuClick = ({ key }: { key: string }) => {
    if (key.startsWith('/')) {
      navigate(key);
    }
  };

  // Open change handler
  const handleOpenChange = (keys: string[]) => {
    const latestOpenKey = keys.find((key) => !openKeys.includes(key));

    if (!latestOpenKey || !ROOT_SUBMENU_KEYS.includes(latestOpenKey as (typeof ROOT_SUBMENU_KEYS)[number])) {
      setOpenKeys(keys);
    } else {
      setOpenKeys(latestOpenKey ? [latestOpenKey] : []);
    }
  };

  // Plus button click handler
  const handlePlusClick = (itemPath: string) => {
    const addPath = `${itemPath}/add`;
    navigate(addPath);
  };

  // Menu items construction
  const items: MenuProps['items'] = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    // Projects - convert to submenu when collapsed
    ...(collapsed && isCollapseAnimationComplete
      ? [
        {
          key: '/projects',
          icon: <ProjectOutlined />,
          label: '',
          children: [
            {
              key: '/projects',
              label: <CollapsedMenuItem icon={<ProjectOutlined />} label="Projects" isSelected={selectedKeys.includes('/projects')} itemPath="/projects" onSuffixClick={handlePlusClick} />,
            },
          ],
        },
      ]
      : [
        {
          key: '/projects',
          icon: <ProjectOutlined />,
          label: <MenuItemWithSuffix label="Projects" suffix={<FiPlusSquare className="text-lg" />} itemPath="/projects" onSuffixClick={handlePlusClick} isSelected={selectedKeys.includes('/projects')} />,
        },
      ]),
    // Customers - convert to submenu when collapsed
    ...(collapsed && isCollapseAnimationComplete
      ? [
        {
          key: '/customers',
          icon: <TeamOutlined />,
          label: '',
          children: [
            {
              key: '/customers',
              label: <CollapsedMenuItem icon={<TeamOutlined />} label="Customers" isSelected={selectedKeys.includes('/customers')} itemPath="/customers" onSuffixClick={handlePlusClick} />,
            },
          ],
        },
      ]
      : [
        {
          key: '/customers',
          icon: <TeamOutlined />,
          label: <MenuItemWithSuffix label="Customers" suffix={<FiPlusSquare className="text-lg" />} itemPath="/customers" onSuffixClick={handlePlusClick} isSelected={selectedKeys.includes('/customers')} />,
        },
      ]),
    // Email Templates - convert to submenu when collapsed
    ...(collapsed && isCollapseAnimationComplete
      ? [
        {
          key: '/email-templates',
          icon: <FileTextOutlined />,
          label: '',
          children: [
            {
              key: '/email-templates',
              label: <CollapsedMenuItem icon={<FileTextOutlined />} label="Email Templates" isSelected={selectedKeys.includes('/email-templates')} itemPath="/email-templates" onSuffixClick={handlePlusClick} />,
            },
          ],
        },
      ]
      : [
        {
          key: '/email-templates',
          icon: <FileTextOutlined />,
          label: <MenuItemWithSuffix label="Email Templates" suffix={<FiPlusSquare className="text-lg" />} itemPath="/email-templates" onSuffixClick={handlePlusClick} isSelected={selectedKeys.includes('/email-templates')} />,
        },
      ]),
    // Email Configuration - convert to submenu when collapsed
    ...(collapsed && isCollapseAnimationComplete
      ? [
        {
          key: '/email-configuration',
          icon: <MailOutlined />,
          label: '',
          children: [
            {
              key: '/email-configuration',
              label: <CollapsedMenuItem icon={<MailOutlined />} label="Email Configuration" isSelected={selectedKeys.includes('/email-configuration')} itemPath="/email-configuration" onSuffixClick={handlePlusClick} />,
            },
          ],
        },
      ]
      : [
        {
          key: '/email-configuration',
          icon: <MailOutlined />,
          label: <MenuItemWithSuffix label="Email Configuration" suffix={<FiPlusSquare className="text-lg" />} itemPath="/email-configuration" onSuffixClick={handlePlusClick} isSelected={selectedKeys.includes('/email-configuration')} />,
        },
      ]),
    // Email Markup Setup - convert to submenu when collapsed
    ...(collapsed && isCollapseAnimationComplete
      ? [
        {
          key: '/email-markup-setup',
          icon: <SettingOutlined />,
          label: '',
          children: [
            {
              key: '/email-markup-setup',
              label: <CollapsedMenuItem icon={<SettingOutlined />} label="Email Markup Setup" isSelected={selectedKeys.includes('/email-markup-setup')} itemPath="/email-markup-setup" onSuffixClick={handlePlusClick} />,
            },
          ],
        },
      ]
      : [
        {
          key: '/email-markup-setup',
          icon: <SettingOutlined />,
          label: <MenuItemWithSuffix label="Email Markup Setup" suffix={<FiPlusSquare className="text-lg" />} itemPath="/email-markup-setup" onSuffixClick={handlePlusClick} isSelected={selectedKeys.includes('/email-markup-setup')} />,
        },
      ]),
    {
      key: '/email-service-monitor',
      icon: <MonitorOutlined />,
      label: 'Email Service Monitor',
    },
  ];

  const menuItems = items;

  return (
    <Sider trigger={null} collapsible collapsed={collapsed} width={256} collapsedWidth={80} aria-label="Main navigation">
      <div className="flex items-center justify-start h-18 px-6 border-b border-gray-600/50">
        {collapsed ? (
          <div className="w-8 h-8 bg-[#1570ef] rounded-lg flex items-center justify-center" role="img" aria-label="Email Management System Logo">
            <MailOutlined className="text-white text-lg" aria-hidden="true" />
          </div>
        ) : (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-[#1570ef] rounded-lg flex items-center justify-center" role="img" aria-label="Email Management System Logo">
              <MailOutlined className="text-white text-lg" aria-hidden="true" />
            </div>
            <span className="text-base font-semibold text-white">Email System</span>
          </div>
        )}
      </div>

      <nav role="navigation" aria-label="Navigation menu">
        <Menu
          mode="inline"
          selectedKeys={selectedKeys}
          openKeys={openKeys}
          onOpenChange={handleOpenChange}
          items={menuItems}
          onClick={handleMenuClick}
          theme="dark"
          rootClassName="AkkGlobal-sidebar"
          className="border-none sidebar-menu mt-4 [&_.ant-menu-item]:flex [&_.ant-menu-item]:items-center [&_.ant-menu-item:hover]:text-white [&_.ant-menu-submenu-title:hover]:text-white [&_.ant-menu-item:hover_.anticon]:text-white [&_.ant-menu-submenu-title:hover_.anticon]:text-white"
        />
      </nav>
    </Sider>
  );
};
