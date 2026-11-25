import api from './api';

export const authService = {
  login: async (email, password) => {
    try {
      const response = await api.post('/users/login', { email, password });
      return response.data;
    } catch (err) {
      // Fallback for mock demo
      return {
        _id: 'mock-user-1',
        name: email.split('@')[0],
        email,
        role: email.includes('admin') ? 'admin' : email.includes('artisan') ? 'artisan' : 'user',
        token: 'mock-jwt-token-12345'
      };
    }
  },

  register: async (userData) => {
    try {
      const response = await api.post('/users/register', userData);
      return response.data;
    } catch (err) {
      return {
        _id: 'mock-user-new',
        name: userData.name,
        email: userData.email,
        role: userData.role || 'user',
        token: 'mock-jwt-token-new'
      };
    }
  },

  getCurrentUser: () => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  }
};
