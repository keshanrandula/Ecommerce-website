import express from 'express';
import {
  createOrder,
  getOrderById,
  getMyOrders,
  getArtisanOrders,
  getAllOrders,
  updateOrderStatus,
  releaseEscrow,
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import {
  validateRequiredFields,
  validateObjectId,
} from '../middleware/validateMiddleware.js';

const router = express.Router();

router
  .route('/')
  .get(protect, authorize('admin'), getAllOrders)
  .post(
    protect,
    validateRequiredFields(['orderItems', 'shippingAddress']),
    createOrder
  );

router.get('/my-orders', protect, getMyOrders);
router.get('/artisan', protect, authorize('artisan', 'admin'), getArtisanOrders);

router.get('/:id', protect, validateObjectId('id'), getOrderById);
router.patch(
  '/:id/status',
  protect,
  authorize('artisan', 'admin'),
  validateObjectId('id'),
  updateOrderStatus
);
router.patch(
  '/:id/escrow',
  protect,
  authorize('admin'),
  validateObjectId('id'),
  releaseEscrow
);

export default router;
