import api, { withApiFallback } from './api';
import defaultRegions from '../data/craftRegions';

export const craftRegionService = {
  getAll: (includeInactive = false) =>
    withApiFallback(
      () => api.get('/craft-regions', { params: includeInactive ? { includeInactive: true } : {} }),
      () => defaultRegions,
      'Failed to load craft map regions'
    ),

  getPresets: async () => {
    const response = await api.get('/craft-regions/presets');
    return response.data;
  },

  create: async (regionData) => {
    const response = await api.post('/craft-regions', regionData);
    return response.data;
  },

  update: async (id, regionData) => {
    const response = await api.put(`/craft-regions/${id}`, regionData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/craft-regions/${id}`);
    return response.data;
  },
};

export default craftRegionService;
