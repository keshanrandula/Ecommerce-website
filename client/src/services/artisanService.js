import api, { withApiFallback } from './api';
import { artisans as mockArtisans } from '../data/artisans';

/**
 * Artisan Profiles & Vetting Service
 * Handles listing master makers, studio stats, and administrative approval.
 */
export const artisanService = {
  getDashboardStats: () =>
    withApiFallback(() => api.get('/artisans/dashboard'), () => null, 'Failed to load dashboard stats'),

  getAll: (params = {}) =>
    withApiFallback(() => api.get('/artisans', { params }), () => mockArtisans, 'Failed to load artisans'),

  getById: (id) =>
    withApiFallback(
      () => api.get(`/artisans/${id}`),
      () => mockArtisans.find((a) => a.id === id) || null,
      'Failed to load artisan profile'
    ),

  getPending: () =>
    withApiFallback(
      () => api.get('/artisans/pending'),
      () => [
        {
          id: 'art-chandana',
          name: 'Chandana Wickramasinghe',
          brandName: 'Moratuwa Teak & Kolam Masks',
          craft: 'Traditional Wood Carving & Kolam Masks',
          location: 'Moratuwa, Western Province',
          status: 'Pending',
        },
      ],
      'Failed to load pending artisans'
    ),

  updateStatus: (id, status) =>
    withApiFallback(
      () => api.patch(`/artisans/${id}/status`, { status }),
      () => ({ id, status, updated: true }),
      'Failed to update artisan status'
    ),

  toggleVerified: (id) =>
    withApiFallback(
      () => api.patch(`/artisans/${id}/verify`),
      () => ({ id, verified: true }),
      'Failed to toggle verification badge'
    ),
};

export default artisanService;
