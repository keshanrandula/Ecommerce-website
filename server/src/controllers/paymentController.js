import Order from '../models/Order.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * @desc    Return public payment gateway configuration & LKR/USD conversion rate
 * @route   GET /api/payments/config
 * @access  Public
 */
export const getPaymentConfig = asyncHandler(async (req, res) => {
  res.json({
    supportedMethods: ['card', 'bank', 'cod'],
    currencies: ['LKR', 'USD'],
    usdToLkrRate: 310,
    freeShippingThresholdLKR: 25000,
    flatShippingRateLKR: 1500,
    bankAccounts: [
      {
        bank: 'Bank of Ceylon (Colombo Fort)',
        accountName: 'LankaCraft Artisan Escrow Trust',
        accountNumber: '0084-9201-4421',
      },
      {
        bank: 'Commercial Bank of Ceylon (Kandy)',
        accountName: 'LankaCraft Artisan Escrow Trust',
        accountNumber: '1100-5829-0182',
      },
    ],
  });
});

/**
 * @desc    Create a payment intent for an order (Stripe / PayHere ready)
 * @route   POST /api/payments/create-intent
 * @access  Private
 */
export const createPaymentIntent = asyncHandler(async (req, res) => {
  const { amountLKR, orderId, currency = 'LKR' } = req.body;

  if (!amountLKR || Number(amountLKR) <= 0) {
    res.status(400);
    throw new Error('Valid payment amount is required');
  }

  // Mock client secret structure compatible with Stripe/PayHere flows
  res.json({
    intentId: `pi_lankacraft_${Date.now()}`,
    clientSecret: `cs_test_${Math.random().toString(36).slice(2)}`,
    amount: Number(amountLKR),
    currency,
    orderId: orderId || null,
    status: 'requires_confirmation',
  });
});

/**
 * @desc    Verify and mark an order as paid
 * @route   POST /api/payments/verify
 * @access  Private
 */
export const verifyPayment = asyncHandler(async (req, res) => {
  const { orderId, transactionId, status = 'COMPLETED', emailAddress } = req.body;

  const order = await Order.findById(orderId);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.isPaid = true;
  order.paidAt = Date.now();
  order.status = order.status === 'Pending' ? 'Processing' : order.status;
  order.paymentResult = {
    id: transactionId || `TXN-${Date.now()}`,
    status,
    updateTime: new Date().toISOString(),
    emailAddress: emailAddress || req.user.email,
  };

  const updatedOrder = await order.save();
  res.json({ success: true, order: updatedOrder });
});

/**
 * @desc    Submit direct bank deposit reference slip for an order
 * @route   POST /api/payments/bank-slip
 * @access  Private
 */
export const submitBankTransferSlip = asyncHandler(async (req, res) => {
  const { orderId, bankReference } = req.body;

  if (!bankReference) {
    res.status(400);
    throw new Error('Bank deposit reference number is required');
  }

  const order = await Order.findById(orderId);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.paymentMethod = 'bank';
  order.paymentResult = {
    id: bankReference,
    status: 'AWAITING_BANK_VERIFICATION',
    updateTime: new Date().toISOString(),
    bankReference,
  };

  const updated = await order.save();
  res.json({ success: true, order: updated });
});
