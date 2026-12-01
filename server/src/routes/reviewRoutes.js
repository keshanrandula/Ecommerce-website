import express from 'express';
import {
  getProductReviews,
  createReview,
  deleteReview,
} from '../controllers/reviewController.js';
import { protect } from '../middleware/authMiddleware.js';
import {
  validateRequiredFields,
  validateObjectId,
} from '../middleware/validateMiddleware.js';

const router = express.Router();

router
  .route('/product/:productId')
  .get(validateObjectId('productId'), getProductReviews)
  .post(
    protect,
    validateObjectId('productId'),
    validateRequiredFields(['rating', 'comment']),
    createReview
  );

router.delete('/:id', protect, validateObjectId('id'), deleteReview);

export default router;
