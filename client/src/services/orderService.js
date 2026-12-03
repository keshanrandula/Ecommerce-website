import api, { withApiFallback } from './api';

/**
 * Order Placement & Escrow Fulfillment API Service
 * Manages customer checkout, artisan fulfillment updates, and admin escrow settlement.
 */
export const orderService = {
  createOrder: (orderData) =>
    withApiFallback(
      () => api.post('/orders', orderData),
      () => ({
        _id: `LK-${Math.floor(100000 + Math.random() * 900000)}`,
        ...orderData,
        status: 'Pending',
        createdAt: new Date().toISOString(),
      }),
      'Failed to place order'
    ),

  getOrderById: (id) =>
    withApiFallback(() => api.get(`/orders/${id}`), () => null, 'Failed to fetch order'),

  getMyOrders: () =>
    withApiFallback(() => api.get('/orders/my-orders'), () => [], 'Failed to fetch orders'),

  getArtisanOrders: () =>
    withApiFallback(() => api.get('/orders/artisan'), () => [], 'Failed to fetch studio orders'),

  getAllOrders: (params = {}) =>
    withApiFallback(() => api.get('/orders', { params }), () => [], 'Failed to fetch all orders'),

  updateOrderStatus: (id, status) =>
    withApiFallback(
      () => api.patch(`/orders/${id}/status`, { status }),
      () => ({ id, status, success: true }),
      'Failed to update order status'
    ),

  releaseEscrow: (id) =>
    withApiFallback(
      () => api.patch(`/orders/${id}/escrow`),
      () => ({ id, escrowStatus: 'Released to Artisan', success: true }),
      'Failed to release escrow'
    ),
};

export default orderService;
