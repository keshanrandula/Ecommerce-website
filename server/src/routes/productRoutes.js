import express from 'express';
import {
  getProducts,
  getProductById,
  getMyProducts,
  getProductsByArtisan,
  createProduct,
  updateProduct,
  deleteProduct,
  getCategories,
} from '../controllers/productController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';
import { uploadSingleImage } from '../middleware/uploadMiddleware.js';
import {
  validateRequiredFields,
  validateObjectId,
} from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/categories', getCategories);
router.get('/mine', protect, authorize('artisan', 'admin'), getMyProducts);
router.get('/artisan/:artisanId', validateObjectId('artisanId'), getProductsByArtisan);

router
  .route('/')
  .get(getProducts)
  .post(
    protect,
    authorize('artisan', 'admin'),
    uploadSingleImage,
    validateRequiredFields(['name', 'category', 'price', 'description']),
    createProduct
  );

router
  .route('/:id')
  .get(validateObjectId('id'), getProductById)
  .put(
    protect,
    authorize('artisan', 'admin'),
    validateObjectId('id'),
    uploadSingleImage,
    updateProduct
  )
  .delete(
    protect,
    authorize('artisan', 'admin'),
    validateObjectId('id'),
    deleteProduct
  );

export default router;
