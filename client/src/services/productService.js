import api from './api';
import { products as mockProducts } from '../data/products';

export const productService = {
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/products', { params });
      return response.data;
    } catch (err) {
      // Return mock products with optional filtering
      let list = [...mockProducts];
      if (params.category && params.category !== 'All') {
        list = list.filter(p => p.category.toLowerCase() === params.category.toLowerCase());
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
      }
      return list;
    }
  },

  getById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (err) {
      const item = mockProducts.find(p => p.id === id);
      return item || null;
    }
  },

  getByArtisan: async (artisanId) => {
    return mockProducts.filter(p => p.artisanId === artisanId);
  },

  create: async (productData) => {
    try {
      const response = await api.post('/products', productData);
      return response.data;
    } catch (err) {
      return {
        ...productData,
        id: `prod-${Date.now()}`,
        rating: 5.0,
        numReviews: 0,
        createdAt: new Date().toISOString()
      };
    }
  }
};
