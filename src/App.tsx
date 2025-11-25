import { RouterProvider } from 'react-router';
import routes from './routes';
import { ConfigProvider } from 'antd';
import { getTheme } from './theme';
import { AuthProvider, SearchProvider, useTheme } from './contexts';
import { useMemo } from 'react';

const App = () => {
  const { mode } = useTheme();
  
  // Memoize the theme config to avoid unnecessary re-renders
  // It will recalculate immediately when mode changes, reading the updated CSS variables
  // because ThemeProvider now updates the DOM class synchronously before render
  const themeConfig = useMemo(() => getTheme(mode), [mode]);

  return (
    <ConfigProvider theme={themeConfig}>
      <AuthProvider>
        <SearchProvider>
          <RouterProvider router={routes} />
        </SearchProvider>
      </AuthProvider>
    </ConfigProvider>
  );
};

export default App;
