import express from 'express';
import {
  getCraftRegions,
  getCityPresets,
  createCraftRegion,
  updateCraftRegion,
  deleteCraftRegion,
} from '../controllers/craftRegionController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', getCraftRegions);
router.get('/presets', protect, authorize('admin'), getCityPresets);
router.post('/', protect, authorize('admin'), createCraftRegion);
router.put('/:id', protect, authorize('admin'), updateCraftRegion);
router.delete('/:id', protect, authorize('admin'), deleteCraftRegion);

export default router;
