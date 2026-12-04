import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * ProtectedRoute Component
 * Restricts access to routes based on authentication status and user role.
 *
 * @param {Array<string>} allowedRoles - Array of authorized roles, e.g. ['customer'], ['artisan'], or ['admin']
 */
export default function ProtectedRoute({ allowedRoles = [] }) {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="w-8 h-8 border-4 border-green/30 border-t-green rounded-full animate-spin" />
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    const isAdminOnlyRoute =
      allowedRoles.length > 0 && allowedRoles.every((r) => r === 'admin');
    const loginPath = isAdminOnlyRoute ? '/admin' : '/login';
    return <Navigate to={loginPath} state={{ from: location }} replace />;
  }

  const userRole = user.role === 'user' ? 'customer' : user.role;
  const isAuthorized =
    allowedRoles.length === 0 ||
    allowedRoles.some((r) => r === userRole || (r === 'customer' && user.role === 'user'));

  if (!isAuthorized) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
