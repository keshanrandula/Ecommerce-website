import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

/**
 * AuthProvider Component
 * Manages user authentication state, token storage, and role-based permissions.
 * Persists session state to localStorage under 'lankacraft_user' and 'lankacraft_token'.
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('lankacraft_user');
      if (!savedUser) return null;
      const parsed = JSON.parse(savedUser);
      const token = parsed?.token || localStorage.getItem('lankacraft_token') || '';
      if (!token || token.startsWith('demo-') || token.startsWith('mock-')) {
        localStorage.removeItem('lankacraft_user');
        localStorage.removeItem('lankacraft_token');
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  // Sync user state with localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('lankacraft_user', JSON.stringify(user));
      if (user.token) {
        localStorage.setItem('lankacraft_token', user.token);
      }
    } else {
      localStorage.removeItem('lankacraft_user');
      localStorage.removeItem('lankacraft_token');
    }
  }, [user]);

  // Sync logout if any API request returns 401 Unauthorized
  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener('lankacraft:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('lankacraft:unauthorized', handleUnauthorized);
  }, []);

  /**
   * Log in user with credential response object
   */
  const login = (userData) => {
    setUser(userData);
  };

  /**
   * Register new user profile
   */
  const register = (userData) => {
    setUser(userData);
  };

  /**
   * Clear session and log out
   */
  const logout = () => {
    setUser(null);
  };

  /**
   * Demo Utility: Switch roles on the fly ('customer' | 'artisan' | 'admin')
   * Useful for rapid testing across the marketplace, studio, and admin panel.
   */
  const switchRole = (newRole) => {
    if (!user) {
      setUser({
        _id: `demo-${newRole}`,
        name: `Demo ${newRole.charAt(0).toUpperCase() + newRole.slice(1)}`,
        email: `${newRole}@lankacraft.lk`,
        role: newRole,
        token: 'demo-jwt-token-lankacraft',
      });
    } else {
      setUser({
        ...user,
        role: newRole,
      });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        login,
        register,
        logout,
        switchRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/**
 * Hook to access authentication context
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
