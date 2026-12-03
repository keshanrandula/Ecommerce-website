import Order from '../models/Order.js';
import Product from '../models/Product.js';
import sendEmail from '../utils/sendEmail.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * @desc    Create a new customer order
 * @route   POST /api/orders
 * @access  Private
 */
export const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, discountPrice = 0 } = req.body;

  if (!orderItems || orderItems.length === 0) {
    res.status(400);
    throw new Error('No order items provided');
  }

  // Batch fetch all requested products in 1 query and index in a HashMap for O(1) lookup
  const productIds = [...new Set(orderItems.map((item) => String(item.product || item.id)))];
  const products = await Product.find({ _id: { $in: productIds } });
  const productMap = new Map(products.map((p) => [p._id.toString(), p]));

  let itemsPrice = 0;
  const resolvedItems = [];
  const stockDeductions = new Map(); // Aggregate qty per productId in case of duplicate lines

  for (const item of orderItems) {
    const productId = String(item.product || item.id);
    const product = productMap.get(productId);

    if (!product) {
      res.status(404);
      throw new Error(`Product not found: ${item.name || productId}`);
    }

    const qty = Math.max(1, Number(item.qty || item.quantity || 1));
    const totalQtyForProduct = (stockDeductions.get(productId) || 0) + qty;
    if (product.countInStock < totalQtyForProduct) {
      res.status(400);
      throw new Error(`Insufficient stock for "${product.name}". Available: ${product.countInStock}`);
    }

    stockDeductions.set(productId, totalQtyForProduct);
    itemsPrice += product.price * qty;

    resolvedItems.push({
      name: product.name,
      qty,
      image: product.image,
      price: product.price,
      product: product._id,
      artisan: product.user,
    });
  }

  // Single atomic bulkWrite to decrement stock across all ordered products
  const bulkOps = Array.from(stockDeductions.entries()).map(([productId, qty]) => ({
    updateOne: {
      filter: { _id: productId, countInStock: { $gte: qty } },
      update: { $inc: { countInStock: -qty } },
    },
  }));
  if (bulkOps.length > 0) {
    await Product.bulkWrite(bulkOps);
  }

  // Free shipping threshold: LKR 25,000
  const shippingPrice = itemsPrice >= 25000 ? 0 : 1500;
  const totalPrice = Math.max(0, itemsPrice - Number(discountPrice) + shippingPrice);

  const order = await Order.create({
    user: req.user._id,
    orderItems: resolvedItems,
    shippingAddress,
    paymentMethod: paymentMethod || 'card',
    itemsPrice,
    shippingPrice,
    discountPrice: Number(discountPrice),
    totalPrice,
    isPaid: paymentMethod === 'card',
    paidAt: paymentMethod === 'card' ? Date.now() : undefined,
  });

  if (shippingAddress?.email) {
    sendEmail({
      to: shippingAddress.email,
      subject: `Order Confirmed: ${order.orderNumber} — LankaCraft`,
      text: `Ayubowan ${shippingAddress.fullName}, your order ${order.orderNumber} for LKR ${totalPrice.toLocaleString()} has been received by our village cooperatives.`,
    }).catch(() => {});
  }

  res.status(201).json(order);
});

/**
 * @desc    Get single order by ID
 * @route   GET /api/orders/:id
 * @access  Private (buyer, involved artisan, or admin)
 */
export const getOrderById = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  const isBuyer = order.user._id.toString() === req.user._id.toString();
  const isArtisanOwner = order.orderItems.some(
    (item) => item.artisan && item.artisan.toString() === req.user._id.toString()
  );

  if (!isBuyer && !isArtisanOwner && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to view this order');
  }

  res.json(order);
});

/**
 * @desc    Get logged-in customer's orders
 * @route   GET /api/orders/my-orders
 * @access  Private
 */
export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort('-createdAt');
  res.json(orders);
});

/**
 * @desc    Get orders containing items belonging to the logged-in artisan
 * @route   GET /api/orders/artisan
 * @access  Private (artisan, admin)
 */
export const getArtisanOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({
    'orderItems.artisan': req.user._id,
  })
    .populate('user', 'name email phone')
    .sort('-createdAt');

  res.json(orders);
});

/**
 * @desc    Get all platform orders (Admin only)
 * @route   GET /api/orders
 * @access  Private (admin)
 */
export const getAllOrders = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status && req.query.status !== 'All') {
    filter.status = req.query.status;
  }

  const orders = await Order.find(filter)
    .populate('user', 'name email')
    .sort('-createdAt');

  res.json(orders);
});

/**
 * @desc    Update order fulfillment status
 * @route   PATCH /api/orders/:id/status
 * @access  Private (artisan, admin)
 */
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status, trackingCode } = req.body;
  const order = await Order.findById(req.params.id);

  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  const isArtisanOwner = order.orderItems.some(
    (item) => item.artisan && item.artisan.toString() === req.user._id.toString()
  );

  if (!isArtisanOwner && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to update fulfillment status for this order');
  }

  order.status = status || order.status;
  if (trackingCode) order.trackingCode = trackingCode;

  if (status === 'Delivered') {
    order.isDelivered = true;
    order.deliveredAt = Date.now();
  }

  const updated = await order.save();
  res.json(updated);
});

/**
 * @desc    Release escrow payment to artisan (Admin only)
 * @route   PATCH /api/orders/:id/escrow
 * @access  Private (admin)
 */
export const releaseEscrow = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }

  order.escrowStatus = 'Released to Artisan';
  if (!order.isPaid) {
    order.isPaid = true;
    order.paidAt = Date.now();
  }

  const updated = await order.save();
  res.json(updated);
});
