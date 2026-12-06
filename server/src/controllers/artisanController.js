import ArtisanProfile from '../models/ArtisanProfile.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import sendEmail from '../utils/sendEmail.js';
import { uploadImageBuffer } from '../config/cloudinary.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * @desc    Fetch all artisan profiles (optional status / verification filter)
 * @route   GET /api/artisans
 * @access  Public
 */
export const getArtisans = asyncHandler(async (req, res) => {
  const filter = {};

  if (req.query.status) {
    filter.status = req.query.status;
  } else if (!req.query.includeAll) {
    filter.status = 'Approved';
  }

  if (req.query.verified === 'true') {
    filter.isVerified = true;
  }

  const artisans = await ArtisanProfile.find(filter).sort('-isVerified -rating').lean();

  // Fill studioImage/coverImage from the artisan's latest product if they haven't set a studio cover yet
  const missingIds = artisans
    .filter((a) => !a.studioImage && !a.coverImage)
    .map((a) => a._id);

  if (missingIds.length > 0) {
    const fallbackProducts = await Product.find({
      artisan: { $in: missingIds },
      image: { $ne: '' },
    })
      .select('artisan image')
      .sort('-createdAt')
      .lean();

    const imageByArtisan = new Map();
    fallbackProducts.forEach((p) => {
      const key = String(p.artisan);
      if (!imageByArtisan.has(key) && p.image) {
        imageByArtisan.set(key, p.image);
      }
    });

    artisans.forEach((a) => {
      const fallbackImg = imageByArtisan.get(String(a._id));
      if (fallbackImg) {
        a.studioImage = fallbackImg;
        a.coverImage = fallbackImg;
      }
    });
  }

  res.json(artisans);
});

/**
 * @desc    Fetch single artisan profile with their handcrafted products
 * @route   GET /api/artisans/:id
 * @access  Public
 */
export const getArtisanById = asyncHandler(async (req, res) => {
  const artisan = await ArtisanProfile.findById(req.params.id);

  if (!artisan) {
    res.status(404);
    throw new Error('Artisan studio profile not found');
  }

  const products = await Product.find({
    $or: [{ artisan: artisan._id }, { user: artisan.user }],
    moderationStatus: { $ne: 'Flagged' },
  }).sort('-createdAt');

  const artisanObj = artisan.toObject();
  if (!artisanObj.studioImage && !artisanObj.coverImage && products[0]?.image) {
    artisanObj.studioImage = products[0].image;
    artisanObj.coverImage = products[0].image;
  }

  res.json({
    ...artisanObj,
    products,
  });
});

/**
 * @desc    Get aggregated dashboard stats and recent orders for logged-in artisan
 * @route   GET /api/artisans/dashboard
 * @access  Private (artisan, admin)
 */
export const getArtisanDashboardStats = asyncHandler(async (req, res) => {
  const [artisanProfile, myProducts, myOrders] = await Promise.all([
    ArtisanProfile.findOne({ user: req.user._id }),
    Product.find({ user: req.user._id }).sort('-createdAt'),
    Order.find({ 'orderItems.artisan': req.user._id })
      .populate('user', 'name email')
      .sort('-createdAt'),
  ]);

  let totalEarningsLKR = 0;
  let pendingDispatchCount = 0;

  myOrders.forEach((order) => {
    if (order.status !== 'Cancelled') {
      order.orderItems.forEach((item) => {
        if (item.artisan && item.artisan.toString() === req.user._id.toString()) {
          totalEarningsLKR += item.price * item.qty;
        }
      });
    }
    if (['Pending', 'Processing', 'In Production'].includes(order.status)) {
      pendingDispatchCount += 1;
    }
  });

  const lowStockProducts = myProducts
    .filter((p) => p.countInStock <= 5)
    .slice(0, 5)
    .map((p) => ({
      id: p._id,
      name: p.name,
      category: p.category,
      stock: p.countInStock,
    }));

  res.json({
    studioName: artisanProfile?.brandName || `${req.user.name}'s Studio`,
    status: artisanProfile?.status || 'Pending',
    isVerified: Boolean(artisanProfile?.isVerified),
    totalEarningsLKR,
    ordersCount: myOrders.length,
    pendingDispatchCount,
    activeProductsCount: myProducts.length,
    lowStockCount: lowStockProducts.length,
    lowStockProducts,
    rating: artisanProfile?.rating || 5.0,
    reviewsCount: artisanProfile?.reviewsCount || 0,
    recentOrders: myOrders.slice(0, 5),
  });
});

/**
 * @desc    Get current logged-in artisan's own studio profile
 * @route   GET /api/artisans/me
 * @access  Private (artisan)
 */
export const getMyArtisanProfile = asyncHandler(async (req, res) => {
  const artisan = await ArtisanProfile.findOne({ user: req.user._id });
  if (!artisan) {
    res.status(404);
    throw new Error('Artisan profile not found for this account');
  }
  res.json(artisan);
});

/**
 * @desc    Update logged-in artisan's studio profile
 * @route   PUT /api/artisans/me
 * @access  Private (artisan)
 */
export const updateMyArtisanProfile = asyncHandler(async (req, res) => {
  const artisan = await ArtisanProfile.findOne({ user: req.user._id });
  if (!artisan) {
    res.status(404);
    throw new Error('Artisan profile not found');
  }

  if (req.file) {
    const uploaded = await uploadImageBuffer(
      req.file.buffer,
      req.file.mimetype,
      'lankacraft/artisans'
    );
    artisan.avatar = uploaded.url;
  }

  const fields = ['name', 'brandName', 'craft', 'location', 'district', 'bio', 'story', 'yearsOfExperience'];
  fields.forEach((field) => {
    if (req.body[field] !== undefined) {
      artisan[field] = req.body[field];
    }
  });

  const updated = await artisan.save();
  res.json(updated);
});

/**
 * @desc    Fetch pending artisan applications awaiting review
 * @route   GET /api/artisans/pending
 * @access  Private (admin)
 */
export const getPendingArtisans = asyncHandler(async (req, res) => {
  const pending = await ArtisanProfile.find({ status: 'Pending' })
    .populate('user', 'name email phone createdAt')
    .sort('-createdAt');
  res.json(pending);
});

/**
 * @desc    Approve or reject an artisan studio application
 * @route   PATCH /api/artisans/:id/status
 * @access  Private (admin)
 */
export const updateArtisanStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  if (!['Pending', 'Approved', 'Rejected'].includes(status)) {
    res.status(400);
    throw new Error('Status must be Pending, Approved, or Rejected');
  }

  const artisan = await ArtisanProfile.findById(req.params.id).populate('user', 'email name');
  if (!artisan) {
    res.status(404);
    throw new Error('Artisan profile not found');
  }

  artisan.status = status;
  if (status === 'Approved') {
    artisan.isVerified = true;
  } else if (status === 'Rejected') {
    artisan.isVerified = false;
  }

  const updated = await artisan.save();

  if (artisan.user?.email) {
    sendEmail({
      to: artisan.user.email,
      subject: `LankaCraft Studio Application Update: ${status}`,
      text: `Ayubowan ${artisan.name}, your LankaCraft workshop application status has been updated to: ${status}.`,
    }).catch(() => {});
  }

  res.json(updated);
});

/**
 * @desc    Toggle Verified Master Heritage badge
 * @route   PATCH /api/artisans/:id/verify
 * @access  Private (admin)
 */
export const toggleVerifiedBadge = asyncHandler(async (req, res) => {
  const artisan = await ArtisanProfile.findById(req.params.id);
  if (!artisan) {
    res.status(404);
    throw new Error('Artisan profile not found');
  }

  artisan.isVerified = !artisan.isVerified;
  const updated = await artisan.save();
  res.json(updated);
});
