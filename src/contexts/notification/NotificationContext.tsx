import {createContext} from 'react';
import type {NotificationApi} from './NotificationProvider';

export const NotificationContext = createContext<NotificationApi | null>(null);
