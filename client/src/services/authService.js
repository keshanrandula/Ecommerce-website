import api from './api';

/**
 * Authentication & User Profile API Service
 * Ready to connect with backend endpoints (/api/auth or /api/users) with graceful mock fallbacks.
 */
export const authService = {
  /**
   * Log in user
   * POST /api/auth/login or /api/users/login
   */
  login: async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password }, { timeout: 20000 });
      if (response.data.token) {
        localStorage.setItem('lankacraft_token', response.data.token);
      }
      return response.data;
    } catch (err) {
      if (err.response) {
        throw new Error(err.response.data?.message || 'Invalid email or password');
      }
      throw new Error('Unable to connect to the server. Please ensure the backend server is running.');
    }
  },

  /**
   * Register new user profile (Customer or Artisan)
   * POST /api/auth/register
   */
  register: async (userData) => {
    try {
      const response = await api.post('/auth/register', userData, { timeout: 20000 });
      if (response.data.token) {
        localStorage.setItem('lankacraft_token', response.data.token);
      }
      return response.data;
    } catch (err) {
      if (err.response) {
        throw new Error(err.response.data?.message || 'Registration failed');
      }
      throw new Error('Unable to connect to the server. Please ensure the backend server is running.');
    }
  },

  /**
   * Fetch current authenticated user's profile
   * GET /api/users/profile
   */
  getProfile: async () => {
    try {
      const response = await api.get('/users/profile');
      return response.data;
    } catch (err) {
      const saved = localStorage.getItem('lankacraft_user');
      return saved ? JSON.parse(saved) : null;
    }
  },

  /**
   * Update profile information
   * PUT /api/users/profile
   */
  updateProfile: async (profileData) => {
    const response = await api.put('/users/profile', profileData);
    return response.data;
  },

  /**
   * Clear session tokens
   */
  logout: () => {
    localStorage.removeItem('lankacraft_token');
    localStorage.removeItem('lankacraft_user');
    localStorage.removeItem('token');
  },
};

export default authService;
