import api from './api';
import { artisans as mockArtisans } from '../data/artisans';

/**
 * Artisan Profiles & Vetting Service
 * Handles listing master makers, retrieving public workshop portfolios, and administrative approval.
 */
export const artisanService = {
  /**
   * Fetch aggregated studio dashboard stats for the logged-in artisan
   * GET /api/artisans/dashboard
   */
  getDashboardStats: async () => {
    try {
      const response = await api.get('/artisans/dashboard');
      return response.data;
    } catch (err) {
      if (err.response) {
        throw new Error(err.response.data?.message || 'Failed to load dashboard stats');
      }
      return null;
    }
  },

  /**
   * Fetch all registered artisans
   * GET /api/artisans
   */
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/artisans', { params });
      return response.data;
    } catch (err) {
      return mockArtisans;
    }
  },

  /**
   * Fetch single artisan by ID
   * GET /api/artisans/:id
   */
  getById: async (id) => {
    try {
      const response = await api.get(`/artisans/${id}`);
      return response.data;
    } catch (err) {
      return mockArtisans.find((a) => a.id === id) || null;
    }
  },

  /**
   * Fetch pending artisan applicants (Admin only)
   * GET /api/artisans/pending
   */
  getPending: async () => {
    try {
      const response = await api.get('/artisans/pending');
      return response.data;
    } catch (err) {
      return [
        {
          id: 'art-chandana',
          name: 'Chandana Wickramasinghe',
          brandName: 'Moratuwa Teak & Kolam Masks',
          craft: 'Traditional Wood Carving & Kolam Masks',
          location: 'Moratuwa, Western Province',
          status: 'Pending',
        },
      ];
    }
  },

  /**
   * Approve or reject artisan onboarding (Admin only)
   * PATCH /api/artisans/:id/status
   */
  updateStatus: async (id, status) => {
    try {
      const response = await api.patch(`/artisans/${id}/status`, { status });
      return response.data;
    } catch (err) {
      return { id, status, updated: true };
    }
  },

  /**
   * Toggle Verified Master Heritage Badge (Admin only)
   * PATCH /api/artisans/:id/verify
   */
  toggleVerified: async (id) => {
    try {
      const response = await api.patch(`/artisans/${id}/verify`);
      return response.data;
    } catch (err) {
      return { id, verified: true };
    }
  },
};

export default artisanService;
