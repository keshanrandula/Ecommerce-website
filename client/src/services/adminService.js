import api, { withApiFallback } from './api';
import { products as mockProducts } from '../data/products';

/**
 * Platform Administration & Governance Service
 * Connects AdminDashboard, ManageUsers, and ManageProducts to /api/admin endpoints.
 */
export const adminService = {
  getStats: () =>
    withApiFallback(() => api.get('/admin/stats'), () => null, 'Failed to load admin statistics'),

  getUsers: (params = {}) =>
    withApiFallback(() => api.get('/admin/users', { params }), () => [], 'Failed to load users'),

  updateUserRole: (id, role) =>
    withApiFallback(
      () => api.patch(`/admin/users/${id}/role`, { role }),
      () => ({ id, role }),
      'Failed to update user role'
    ),

  toggleUserStatus: (id) =>
    withApiFallback(
      () => api.patch(`/admin/users/${id}/status`),
      () => ({ id }),
      'Failed to update account status'
    ),

  getAllProducts: () =>
    withApiFallback(
      () => api.get('/admin/products'),
      () => mockProducts.map((p) => ({ ...p, moderationStatus: 'Approved' })),
      'Failed to load catalogue products'
    ),

  moderateProduct: (id, payload) =>
    withApiFallback(
      () => api.patch(`/admin/products/${id}/moderate`, payload),
      () => ({ id, ...payload }),
      'Failed to moderate product'
    ),

  deleteProduct: (id) =>
    withApiFallback(
      () => api.delete(`/products/${id}`),
      () => ({ success: true, id }),
      'Failed to delete product'
    ),
};

export default adminService;
