import {createContext} from 'react';
import type {UserProject, UserCustomer} from '@/types';

// User type definition
export interface User {
  id: string;
  firstName: string;
  lastName: string;
  userName: string;
  email: string;
  name: string;
  role: string;
  userTypeId: number;
  expiresIn: number;
  projects: UserProject[];
  customers: UserCustomer[];
  avatar?: string;
}

// Login credentials interface
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

// Auth context type definition
export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (userData: Partial<User>) => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
