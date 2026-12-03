import User from '../models/User.js';
import ArtisanProfile from '../models/ArtisanProfile.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * @desc    Get aggregated admin dashboard statistics
 * @route   GET /api/admin/stats
 * @access  Private (admin)
 */
export const getAdminStats = asyncHandler(async (req, res) => {
  const [
    totalUsers,
    approvedArtisans,
    pendingArtisans,
    totalProducts,
    totalOrders,
    revenueAgg,
    recentOrders,
  ] = await Promise.all([
    User.countDocuments(),
    ArtisanProfile.countDocuments({ status: 'Approved' }),
    ArtisanProfile.countDocuments({ status: 'Pending' }),
    Product.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      { $group: { _id: null, totalGMV: { $sum: '$totalPrice' } } },
    ]),
    Order.find({}).populate('user', 'name email').sort('-createdAt').limit(5),
  ]);

  res.json({
    totalGMV: revenueAgg[0]?.totalGMV || 0,
    totalUsers,
    approvedArtisans,
    pendingArtisans,
    totalProducts,
    totalOrders,
    recentOrders,
  });
});

/**
 * @desc    Get all platform users with optional search and role filter
 * @route   GET /api/admin/users
 * @access  Private (admin)
 */
export const getAllUsers = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.role && req.query.role !== 'All') {
    filter.role = req.query.role;
  }
  if (req.query.search) {
    const regex = new RegExp(req.query.search.trim(), 'i');
    filter.$or = [{ name: regex }, { email: regex }];
  }

  const users = await User.find(filter).select('-password').sort('-createdAt');
  res.json(users);
});

/**
 * @desc    Update a user's role ('customer' | 'artisan' | 'admin')
 * @route   PATCH /api/admin/users/:id/role
 * @access  Private (admin)
 */
export const updateUserRole = asyncHandler(async (req, res) => {
  const { role } = req.body;
  if (!['customer', 'artisan', 'admin'].includes(role)) {
    res.status(400);
    throw new Error('Role must be customer, artisan, or admin');
  }

  const user = await User.findById(req.params.id).select('-password');
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.role = role;
  const updated = await user.save();
  res.json(updated);
});

/**
 * @desc    Toggle user account status ('Active' <-> 'Suspended')
 * @route   PATCH /api/admin/users/:id/status
 * @access  Private (admin)
 */
export const toggleUserStatus = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (user._id.toString() === req.user._id.toString()) {
    res.status(400);
    throw new Error('Administrators cannot suspend their own account');
  }

  user.status = user.status === 'Active' ? 'Suspended' : 'Active';
  const updated = await user.save();
  res.json(updated);
});

/**
 * @desc    Moderate product (approve/flag or toggle featured showcase)
 * @route   PATCH /api/admin/products/:id/moderate
 * @access  Private (admin)
 */
export const moderateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  if (req.body.moderationStatus) {
    if (!['Approved', 'Under Review', 'Flagged'].includes(req.body.moderationStatus)) {
      res.status(400);
      throw new Error('Invalid moderationStatus value');
    }
    product.moderationStatus = req.body.moderationStatus;
  }

  if (typeof req.body.isFeatured === 'boolean') {
    product.isFeatured = req.body.isFeatured;
  }

  const updated = await product.save();
  res.json(updated);
});

/**
 * @desc    Get all products including flagged items for Admin moderation
 * @route   GET /api/admin/products
 * @access  Private (admin)
 */
export const getAdminProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({}).sort('-createdAt');
  res.json(products);
});
