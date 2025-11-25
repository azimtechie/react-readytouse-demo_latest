import {Navigate, useLocation} from 'react-router';
import {useAuth} from '@/contexts/auth';
import {Spin} from 'antd';

interface RouteWrapperProps {
  children: React.ReactNode;
}

// Public route - redirects to dashboard if already authenticated
export const PublicRoute = ({children}: RouteWrapperProps) => {
  const {isAuthenticated, isLoading} = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// Protected route - requires authentication
export const AuthenticatedRoute = ({children}: RouteWrapperProps) => {
  const {isAuthenticated, isLoading} = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{from: location}} replace />;
  }

  return <>{children}</>;
};

// Dashboard route - requires authentication
export const DashboardRoute = ({children}: RouteWrapperProps) => {
  return <AuthenticatedRoute>{children}</AuthenticatedRoute>;
};

// You can add more permission-based routes as needed based on your auth context
// For example, if you have user roles or permissions:

// export const AdminRoute = ({ children }: RouteWrapperProps) => {
//   const { user, isAuthenticated, isLoading } = useAuth();
//   const location = useLocation();
//
//   if (isLoading) {
//     return <div className="min-h-screen flex items-center justify-center"><Spin size="large" /></div>;
//   }
//
//   if (!isAuthenticated) {
//     return <Navigate to="/login" state={{ from: location }} replace />;
//   }
//
//   if (user?.role !== 'admin') {
//     return <Navigate to="/dashboard" replace />;
//   }
//
//   return <>{children}</>;
// };
