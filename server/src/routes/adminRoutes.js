import express from 'express';
import {
  getAdminStats,
  getAllUsers,
  updateUserRole,
  toggleUserStatus,
  getAdminProducts,
  moderateProduct,
} from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import {
  validateRequiredFields,
  validateObjectId,
} from '../middleware/validateMiddleware.js';

const router = express.Router();

// All admin routes require authentication + 'admin' role
router.use(protect, authorize('admin'));

router.get('/stats', getAdminStats);
router.get('/users', getAllUsers);
router.patch(
  '/users/:id/role',
  validateObjectId('id'),
  validateRequiredFields(['role']),
  updateUserRole
);
router.patch('/users/:id/status', validateObjectId('id'), toggleUserStatus);
router.get('/products', getAdminProducts);
router.patch('/products/:id/moderate', validateObjectId('id'), moderateProduct);

export default router;
