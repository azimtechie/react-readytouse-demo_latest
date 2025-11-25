import {notification} from 'antd';
import type {ReactNode} from 'react';
import {NotificationContext} from './NotificationContext';
import type {ArgsProps} from 'antd/es/notification';

// Enhanced notification API with simplified string overloads
export interface NotificationApi {
  success: (message: string | ArgsProps) => void;
  error: (message: string | ArgsProps) => void;
  info: (message: string | ArgsProps) => void;
  warning: (message: string | ArgsProps) => void;
  open: (args: ArgsProps) => void;
  destroy: (key?: string) => void;
}

interface NotificationProviderProps {
  children: ReactNode;
}

export function NotificationProvider({children}: NotificationProviderProps) {
  const [notificationApi, contextHolder] = notification.useNotification();

  // Wrapper to handle both string and object arguments
  const enhancedApi: NotificationApi = {
    success: (message: string | ArgsProps) => {
      if (typeof message === 'string') {
        notificationApi.success({message: 'Success', description: message});
      } else {
        notificationApi.success(message);
      }
    },
    error: (message: string | ArgsProps) => {
      if (typeof message === 'string') {
        notificationApi.error({message: 'Error', description: message});
      } else {
        notificationApi.error(message);
      }
    },
    info: (message: string | ArgsProps) => {
      if (typeof message === 'string') {
        notificationApi.info({message: 'Info', description: message});
      } else {
        notificationApi.info(message);
      }
    },
    warning: (message: string | ArgsProps) => {
      if (typeof message === 'string') {
        notificationApi.warning({message: 'Warning', description: message});
      } else {
        notificationApi.warning(message);
      }
    },
    open: notificationApi.open,
    destroy: notificationApi.destroy,
  };

  return (
    <NotificationContext.Provider value={enhancedApi}>
      {contextHolder}
      {children}
    </NotificationContext.Provider>
  );
}
