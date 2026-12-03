import User from '../models/User.js';
import ArtisanProfile from '../models/ArtisanProfile.js';
import generateToken from '../utils/generateToken.js';
import sendEmail from '../utils/sendEmail.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * Format standardized auth response payload
 */
const formatUserPayload = (user, artisanProfile = null) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role === 'user' ? 'customer' : user.role,
  status: user.status,
  studioName: artisanProfile?.brandName,
  craftDiscipline: artisanProfile?.craft,
  region: artisanProfile?.location,
  artisanProfileId: artisanProfile?._id,
  token: generateToken(user._id, user.role === 'user' ? 'customer' : user.role),
});

/**
 * @desc    Register a new user (Customer or Artisan)
 * @route   POST /api/auth/register | POST /api/users/register
 * @access  Public
 */
export const registerUser = asyncHandler(async (req, res) => {
  const {
    name,
    email,
    password,
    phone,
    role = 'customer',
    adminPasskey,
    studioName,
    craftDiscipline,
    region,
  } = req.body;

  const existingUser = await User.findOne({ email: email.toLowerCase() });
  if (existingUser) {
    res.status(400);
    throw new Error('An account with this email already exists');
  }

  let safeRole = 'customer';
  if (role === 'artisan') {
    safeRole = 'artisan';
  } else if (role === 'admin') {
    const expectedKey = process.env.ADMIN_INVITE_CODE || 'LANKA-ADMIN-2026';
    if (adminPasskey !== expectedKey) {
      res.status(403);
      throw new Error('Invalid Admin Invite Passkey');
    }
    safeRole = 'admin';
  }

  const user = await User.create({
    name,
    email: email.toLowerCase(),
    password,
    phone,
    role: safeRole,
  });

  let artisanProfile = null;
  if (safeRole === 'artisan') {
    artisanProfile = await ArtisanProfile.create({
      user: user._id,
      name: user.name,
      brandName: studioName || `${user.name}'s Craft Studio`,
      craft: craftDiscipline || 'Traditional Sri Lankan Handicrafts',
      location: region || 'Central Province (Kandy)',
      status: 'Pending',
      isVerified: false,
    });
  }

  // Non-blocking welcome email
  sendEmail({
    to: user.email,
    subject: 'Ayubowan! Welcome to LankaCraft',
    text: `Hello ${user.name}, thank you for joining the LankaCraft Heritage Guild as a ${safeRole}.`,
  }).catch(() => {});

  res.status(201).json(formatUserPayload(user, artisanProfile));
});

/**
 * @desc    Authenticate user & get JWT token
 * @route   POST /api/auth/login | POST /api/users/login
 * @access  Public
 */
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  if (user.status === 'Suspended') {
    res.status(403);
    throw new Error('Your account has been suspended. Contact support for assistance.');
  }

  let artisanProfile = null;
  if (user.role === 'artisan') {
    artisanProfile = await ArtisanProfile.findOne({ user: user._id });
  }

  res.json(formatUserPayload(user, artisanProfile));
});

/**
 * @desc    Get current logged-in user's profile
 * @route   GET /api/auth/profile | GET /api/users/profile
 * @access  Private
 */
export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('-password');
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  let artisanProfile = null;
  if (user.role === 'artisan') {
    artisanProfile = await ArtisanProfile.findOne({ user: user._id });
  }

  res.json({
    ...user.toObject(),
    artisanProfile,
  });
});

/**
 * @desc    Update current user's profile
 * @route   PUT /api/auth/profile | PUT /api/users/profile
 * @access  Private
 */
export const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select('+password');
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.name = req.body.name || user.name;
  user.phone = req.body.phone || user.phone;
  if (req.body.address) {
    user.address = { ...user.address, ...req.body.address };
  }
  if (req.body.password) {
    user.password = req.body.password;
  }

  const updatedUser = await user.save();
  const artisanProfile =
    updatedUser.role === 'artisan'
      ? await ArtisanProfile.findOne({ user: updatedUser._id })
      : null;

  res.json(formatUserPayload(updatedUser, artisanProfile));
});
