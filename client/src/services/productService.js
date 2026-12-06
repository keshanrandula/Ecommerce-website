import api from './api';
import { products as mockProducts } from '../data/products';
import { categories as mockCategories } from '../data/categories';

/**
 * Product & Catalogue API Service
 * Handles querying, creating, updating, and removing craft items with mock fallbacks.
 */
export const productService = {
  /**
   * Fetch all crafts with optional search, category, sort, and pagination filters
   * GET /api/products
   */
  getAll: async (params = {}) => {
    try {
      const response = await api.get('/products', { params });
      return response.data;
    } catch (err) {
      // Return filtered mock products
      let list = [...mockProducts];
      if (params.category && params.category !== 'All') {
        list = list.filter(
          (p) => p.category.toLowerCase() === params.category.toLowerCase()
        );
      }
      if (params.search) {
        const q = params.search.toLowerCase();
        list = list.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            (p.materials && p.materials.join(' ').toLowerCase().includes(q))
        );
      }
      return list;
    }
  },

  /**
   * Fetch single craft item by ID
   * GET /api/products/:id
   */
  getById: async (id) => {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (err) {
      const item = mockProducts.find((p) => p.id === id);
      return item || null;
    }
  },

  /**
   * Fetch products belonging to the logged-in artisan
   * GET /api/products/mine
   */
  getMyProducts: async () => {
    try {
      const response = await api.get('/products/mine');
      return response.data;
    } catch (err) {
      if (err.response) {
        throw new Error(err.response.data?.message || 'Failed to load studio products');
      }
      return mockProducts;
    }
  },

  /**
   * Fetch crafts listed by a specific artisan
   * GET /api/products/artisan/:artisanId
   */
  getByArtisan: async (artisanId) => {
    try {
      const response = await api.get(`/products/artisan/${artisanId}`);
      return response.data;
    } catch (err) {
      return mockProducts.filter((p) => p.artisanId === artisanId);
    }
  },

  /**
   * Create a new handcrafted listing
   * POST /api/products
   */
  create: async (productData) => {
    try {
      const isFormData = productData instanceof FormData;
      const response = await api.post('/products', productData, {
        headers: isFormData ? { 'Content-Type': undefined } : undefined,
        timeout: 30000,
      });
      return response.data;
    } catch (err) {
      if (err.response) {
        throw new Error(err.response.data?.message || 'Failed to create product');
      }
      return {
        ...productData,
        id: `prod-${Date.now()}`,
        rating: 5.0,
        numReviews: 0,
        createdAt: new Date().toISOString(),
      };
    }
  },

  /**
   * Update existing craft listing
   * PUT /api/products/:id
   */
  update: async (id, productData) => {
    try {
      const isFormData = productData instanceof FormData;
      const response = await api.put(`/products/${id}`, productData, {
        headers: isFormData ? { 'Content-Type': undefined } : undefined,
        timeout: 30000,
      });
      return response.data;
    } catch (err) {
      if (err.response) {
        throw new Error(err.response.data?.message || 'Failed to update product');
      }
      return { ...productData, id };
    }
  },

  /**
   * Delete craft listing
   * DELETE /api/products/:id
   */
  delete: async (id) => {
    try {
      const response = await api.delete(`/products/${id}`);
      return response.data;
    } catch (err) {
      if (err.response) {
        throw new Error(err.response.data?.message || 'Failed to delete product');
      }
      return { success: true, id };
    }
  },

  /**
   * Fetch all heritage craft categories
   * GET /api/categories
   */
  getCategories: async () => {
    try {
      const response = await api.get('/categories');
      return response.data;
    } catch (err) {
      return mockCategories;
    }
  },
};

export default productService;
