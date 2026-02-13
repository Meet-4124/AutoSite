// components/ProtectedRoute.jsx
import { Navigate, useLocation } from 'react-router-dom';
import authService from '@/services/authService';

export default function ProtectedRoute({ children }) {
  const location = useLocation();
  const isAuthenticated = authService.isAuthenticated();

  if (!isAuthenticated) {
    // Redirect to login page with return url
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}


