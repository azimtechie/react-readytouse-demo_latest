import {useContext} from 'react';
import {NotificationContext} from './NotificationContext';
import type {NotificationApi} from './NotificationProvider';

export function useNotification(): NotificationApi {
  const api = useContext(NotificationContext);
  if (!api) {
    throw new Error('useNotification must be used within NotificationProvider');
  }
  return api;
}
