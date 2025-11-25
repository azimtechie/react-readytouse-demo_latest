import { createRoot } from 'react-dom/client';
import './index.css';
import { NotificationProvider, ThemeProvider } from './contexts';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <NotificationProvider>
      <App />
    </NotificationProvider>
  </ThemeProvider>,
);
