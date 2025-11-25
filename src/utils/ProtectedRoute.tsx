import {Navigate, useLocation} from 'react-router';
import {useAuth} from '../contexts/auth';
import {Spin} from 'antd';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

const ProtectedRoute = ({children}: ProtectedRouteProps) => {
  const {isAuthenticated, isLoading} = useAuth();
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{from: location}} replace />;
  }

  // Render protected content
  return <>{children}</>;
};

export default ProtectedRoute;
