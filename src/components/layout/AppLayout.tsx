import React, {useState} from 'react';
import {Layout, theme} from 'antd';
import {Outlet} from 'react-router';
import {AppHeader} from './AppHeader';
import {AppSidebar} from './AppSidebar';

const {Content} = Layout;

const AppLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: {colorBgContainer, borderRadiusLG},
  } = theme.useToken();

  return (
    <Layout className="h-screen overflow-hidden">
      <AppSidebar collapsed={collapsed} />
      <Layout className="flex flex-col h-full">
        <AppHeader collapsed={collapsed} onToggleCollapse={() => setCollapsed(!collapsed)} colorBgContainer={colorBgContainer} />
        <div className="flex-1 overflow-hidden">
          <div className="h-full overflow-y-auto layout-content-scroll">
            <Content
              style={{
                margin: '24px 16px',
                padding: 24,
                background: colorBgContainer,
                borderRadius: borderRadiusLG,
                minHeight: 'calc(100vh - 120px)',
              }}
            >
              <Outlet context={{colorBgContainer, borderRadiusLG}} />
            </Content>
          </div>
        </div>
      </Layout>
    </Layout>
  );
};

export default AppLayout;
