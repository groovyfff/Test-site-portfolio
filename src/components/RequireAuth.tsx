import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface RequireAuthProps {
  children: React.JSX.Element;
}

/**
 * RequireAuth component acts as a router guard for protected paths.
 * It intercepts navigation, checking if the current user possesses a valid 
 * authentication state. If not, it redirects the visitor to the login view 
 * while maintaining the requested path in the location state for deep linking.
 */
export function RequireAuth({ children }: RequireAuthProps) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to /login but preserve the user's intended destination page
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}
