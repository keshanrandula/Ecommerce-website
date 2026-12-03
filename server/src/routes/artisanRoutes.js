import express from 'express';
import {
  getArtisans,
  getArtisanById,
  getArtisanDashboardStats,
  getMyArtisanProfile,
  updateMyArtisanProfile,
  getPendingArtisans,
  updateArtisanStatus,
  toggleVerifiedBadge,
} from '../controllers/artisanController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { uploadSingleImage } from '../middleware/uploadMiddleware.js';
import { validateObjectId } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/', getArtisans);
router.get('/dashboard', protect, authorize('artisan', 'admin'), getArtisanDashboardStats);
router.get('/pending', protect, authorize('admin'), getPendingArtisans);

router
  .route('/me')
  .get(protect, authorize('artisan', 'admin'), getMyArtisanProfile)
  .put(protect, authorize('artisan', 'admin'), uploadSingleImage, updateMyArtisanProfile);

router.get('/:id', validateObjectId('id'), getArtisanById);
router.patch(
  '/:id/status',
  protect,
  authorize('admin'),
  validateObjectId('id'),
  updateArtisanStatus
);
router.patch(
  '/:id/verify',
  protect,
  authorize('admin'),
  validateObjectId('id'),
  toggleVerifiedBadge
);

export default router;
