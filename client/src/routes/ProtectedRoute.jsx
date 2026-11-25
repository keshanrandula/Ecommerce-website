import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

/**
 * ProtectedRoute Component
 * Restricts access to routes based on authentication status and user role.
 *
 * @param {Array<string>} allowedRoles - Array of authorized roles, e.g. ['customer'], ['artisan'], or ['admin']
 */
export default function ProtectedRoute({ allowedRoles = [] }) {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  // If auth state is still resolving, show a clean loader
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="w-8 h-8 border-4 border-green/30 border-t-green rounded-full animate-spin" />
      </div>
    );
  }

  // Not authenticated -> redirect to login with original location state
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Role validation: check if user's role is permitted for this route
  // Supports role aliases (e.g. 'user' or 'customer')
  const userRole = user.role === 'user' ? 'customer' : user.role;
  const isAuthorized = allowedRoles.length === 0 || allowedRoles.some((r) => r === userRole || (r === 'customer' && user.role === 'user'));

  if (!isAuthorized) {
    // If authenticated user attempts to access an unauthorized route, redirect to home
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
