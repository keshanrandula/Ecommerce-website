import express from 'express';
import {
  getPaymentConfig,
  createPaymentIntent,
  verifyPayment,
  submitBankTransferSlip,
} from '../controllers/paymentController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validateRequiredFields } from '../middleware/validateMiddleware.js';

const router = express.Router();

router.get('/config', getPaymentConfig);
router.post(
  '/create-intent',
  protect,
  validateRequiredFields(['amountLKR']),
  createPaymentIntent
);
router.post(
  '/verify',
  protect,
  validateRequiredFields(['orderId']),
  verifyPayment
);
router.post(
  '/bank-slip',
  protect,
  validateRequiredFields(['orderId', 'bankReference']),
  submitBankTransferSlip
);

export default router;
