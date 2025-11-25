import {useState, useEffect, type ReactNode} from 'react';
import {AuthContext, type User, type LoginCredentials, type AuthContextType} from './AuthContext';
import {fetchToken, login as loginApi, logout as logoutApi} from '@/services';
import {useNotification} from '../notification';

// Auth Provider Props
interface AuthProviderProps {
  children: ReactNode;
}

// Auth Provider Component
export const AuthProvider = ({children}: AuthProviderProps) => {
  const notification = useNotification();
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuthStatus = () => {
      try {
        const storedUser = localStorage.getItem('AkkGlobal_user');
        const token = localStorage.getItem('AkkGlobal_token');

        if (storedUser && token) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Error checking auth status:', error);
        // Clear invalid data
        localStorage.removeItem('AkkGlobal_user');
        localStorage.removeItem('AkkGlobal_token');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  // Login function
  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      // Step 1: Fetch authentication token
      const token = await fetchToken({
        username: import.meta.env.VITE_TOKEN_NAME,
        password: import.meta.env.VITE_TOKEN_PASSWORD,
      });

      // Step 2: Login with user credentials
      const response = await loginApi({
        email: credentials.email,
        password: credentials.password,
      });

      if (response.isSuccess && response.value) {
        const userData: User = {
          id: response.value.id.toString(),
          firstName: response.value.firstName,
          lastName: response.value.lastName,
          userName: response.value.userName,
          email: response.value.email,
          name: `${response.value.firstName} ${response.value.lastName}`,
          role: response.value.userTypeId === 1 ? 'admin' : 'user',
          userTypeId: response.value.userTypeId,
          expiresIn: response.value.expiresIn,
          projects: response.value.projects || [],
          customers: response.value.customers || [],
          avatar: undefined,
        };

        // Store user data and token
        localStorage.setItem('AkkGlobal_user', JSON.stringify(userData));
        localStorage.setItem('AkkGlobal_token', token);

        setUser(userData);
        notification.success('Welcome back! You have been successfully logged in.');
      } else {
        throw new Error(response.errorMessageKey || 'Login failed');
      }
    } catch (error) {
      notification.error(error instanceof Error ? error.message : 'Login failed. Please try again.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Logout function
  const logout = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error('Logout API failed:', error);
      // Continue with local logout even if API fails
    } finally {
      localStorage.removeItem('AkkGlobal_user');
      localStorage.removeItem('AkkGlobal_token');
      setUser(null);
      notification.success('You have been successfully logged out.');
    }
  };

  // Update user function
  const updateUser = (userData: Partial<User>) => {
    if (user) {
      const updatedUser = {...user, ...userData};
      setUser(updatedUser);
      localStorage.setItem('AkkGlobal_user', JSON.stringify(updatedUser));
    }
  };

  // Context value
  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
