import ArtisanProfile from '../models/ArtisanProfile.js';
import Product from '../models/Product.js';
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

  const artisans = await ArtisanProfile.find(filter).sort('-isVerified -rating');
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

  res.json({
    ...artisan.toObject(),
    products,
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
