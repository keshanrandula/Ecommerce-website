import express from 'express';
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';
import {
  validateRequiredFields,
  validateEmailField,
} from '../middleware/validateMiddleware.js';

const router = express.Router();

router.post(
  '/register',
  validateRequiredFields(['name', 'email', 'password']),
  validateEmailField,
  registerUser
);

router.post(
  '/login',
  validateRequiredFields(['email', 'password']),
  validateEmailField,
  loginUser
);

router
  .route('/profile')
  .get(protect, getUserProfile)
  .put(protect, updateUserProfile);

export default router;
