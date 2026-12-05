import axios from 'axios';

/**
 * Axios API Instance with Centralized JWT Interceptor
 * Base URL defaults to VITE_API_URL or local Express backend on port 5000.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

/**
 * Request Interceptor
 * Automatically injects the active JWT token into the Authorization header.
 */
api.interceptors.request.use(
  (config) => {
    const token =
      localStorage.getItem('lankacraft_token') ||
      localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

/**
 * Response Interceptor
 * Standardizes API responses and catches 401 Unauthorized errors to clear stale sessions.
 */
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      const reqUrl = error.config?.url || '';
      const isAuthEndpoint = reqUrl.includes('/auth/login') || reqUrl.includes('/auth/register');
      if (!isAuthEndpoint) {
        // Clear stale/invalid session and notify AuthContext
        localStorage.removeItem('lankacraft_token');
        localStorage.removeItem('lankacraft_user');
        localStorage.removeItem('token');
        window.dispatchEvent(new Event('lankacraft:unauthorized'));
      }
    }
    return Promise.reject(error);
  }
);

/**
 * Shared Service Wrapper
 * Executes an API call, propagates real backend HTTP error messages,
 * and falls back gracefully when the backend is offline.
 */
export const withApiFallback = async (requestFn, fallbackFn, defaultError = 'Request failed') => {
  try {
    const response = await requestFn();
    return response.data;
  } catch (err) {
    if (err.response) {
      throw new Error(err.response.data?.message || defaultError);
    }
    return fallbackFn();
  }
};

export default api;
