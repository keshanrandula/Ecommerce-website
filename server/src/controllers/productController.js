import Product from '../models/Product.js';
import Category from '../models/Category.js';
import ArtisanProfile from '../models/ArtisanProfile.js';
import APIFeatures from '../utils/apiFeatures.js';
import { uploadImageBuffer } from '../config/cloudinary.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * @desc    Fetch all products with search, filtering, sorting & pagination
 * @route   GET /api/products
 * @access  Public
 */
export const getProducts = asyncHandler(async (req, res) => {
  const baseQuery = Product.find({ moderationStatus: { $ne: 'Flagged' } });

  const features = new APIFeatures(baseQuery, req.query)
    .search()
    .filter()
    .sort()
    .paginate(24);

  const products = await features.query;
  res.json(products);
});

/**
 * @desc    Fetch single product by ID
 * @route   GET /api/products/:id
 * @access  Public
 */
export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id).populate(
    'artisan',
    'name brandName craft location avatar rating isVerified'
  );

  if (!product) {
    res.status(404);
    throw new Error('Handcrafted piece not found');
  }

  res.json(product);
});

/**
 * @desc    Fetch products belonging to the authenticated artisan
 * @route   GET /api/products/mine
 * @access  Private (artisan, admin)
 */
export const getMyProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({ user: req.user._id }).sort('-createdAt');
  res.json(products);
});

/**
 * @desc    Fetch products created by a specific artisan profile or user
 * @route   GET /api/products/artisan/:artisanId
 * @access  Public
 */
export const getProductsByArtisan = asyncHandler(async (req, res) => {
  const { artisanId } = req.params;
  const products = await Product.find({
    $or: [{ artisan: artisanId }, { user: artisanId }],
  }).sort('-createdAt');

  res.json(products);
});

/**
 * @desc    Create a new product listing (Artisan or Admin)
 * @route   POST /api/products
 * @access  Private (artisan, admin)
 */
export const createProduct = asyncHandler(async (req, res) => {
  const {
    name,
    category,
    price,
    countInStock,
    description,
    materials,
    dimensions,
    location,
    image,
    images,
    tab,
  } = req.body;

  let uploadedImageUrl = image || '';
  if (req.file) {
    const uploaded = await uploadImageBuffer(
      req.file.buffer,
      req.file.mimetype,
      'lankacraft/products'
    );
    uploadedImageUrl = uploaded.url;
  }

  const artisanProfile = await ArtisanProfile.findOne({ user: req.user._id });

  const normalizedMaterials = Array.isArray(materials)
    ? materials
    : typeof materials === 'string'
    ? materials.split(',').map((m) => m.trim()).filter(Boolean)
    : [];

  const product = await Product.create({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    user: req.user._id,
    artisan: artisanProfile?._id,
    artisanName: artisanProfile?.name || req.user.name,
    brandName: artisanProfile?.brandName || 'LankaCraft Artisan Studio',
    location: location || artisanProfile?.location || 'Central Province, Sri Lanka',
    category,
    description,
    price: Number(price),
    countInStock: Number(countInStock) || 0,
    materials: normalizedMaterials,
    dimensions: dimensions || '',
    image: uploadedImageUrl,
    images:
      Array.isArray(images) && images.length > 0
        ? images
        : uploadedImageUrl
        ? [uploadedImageUrl]
        : [],
    tab: tab || 'new',
  });

  // Automatically set studio showcase image from the artisan's first product photo if unset
  if (artisanProfile && uploadedImageUrl && (!artisanProfile.studioImage || !artisanProfile.coverImage)) {
    if (!artisanProfile.studioImage) artisanProfile.studioImage = uploadedImageUrl;
    if (!artisanProfile.coverImage) artisanProfile.coverImage = uploadedImageUrl;
    await artisanProfile.save();
  }

  res.status(201).json(product);
});

/**
 * @desc    Update an existing product listing
 * @route   PUT /api/products/:id
 * @access  Private (owner artisan or admin)
 */
export const updateProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const isOwner = product.user && product.user.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to edit another artisan’s creation');
  }

  if (req.file) {
    const uploaded = await uploadImageBuffer(
      req.file.buffer,
      req.file.mimetype,
      'lankacraft/products'
    );
    product.image = uploaded.url;
    if (!product.images.includes(uploaded.url)) {
      product.images.unshift(uploaded.url);
    }
  } else if (req.body.image) {
    product.image = req.body.image;
  }

  const updatableFields = [
    'name',
    'category',
    'description',
    'price',
    'countInStock',
    'dimensions',
    'location',
    'tab',
  ];

  updatableFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      product[field] = req.body[field];
    }
  });

  if (req.body.materials !== undefined) {
    product.materials = Array.isArray(req.body.materials)
      ? req.body.materials
      : String(req.body.materials)
          .split(',')
          .map((m) => m.trim())
          .filter(Boolean);
  }

  const updatedProduct = await product.save();
  res.json(updatedProduct);
});

/**
 * @desc    Delete a product listing
 * @route   DELETE /api/products/:id
 * @access  Private (owner artisan or admin)
 */
export const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const isOwner = product.user && product.user.toString() === req.user._id.toString();
  if (!isOwner && req.user.role !== 'admin') {
    res.status(403);
    throw new Error('Not authorized to remove another artisan’s creation');
  }

  await product.deleteOne();
  res.json({ success: true, message: 'Product removed from catalogue', id: req.params.id });
});

/**
 * @desc    Get all active heritage craft categories
 * @route   GET /api/categories | GET /api/products/categories
 * @access  Public
 */
export const getCategories = asyncHandler(async (req, res) => {
  const [categories, counts] = await Promise.all([
    Category.find({ isActive: true }).sort('name').lean(),
    Product.aggregate([
      { $match: { moderationStatus: { $ne: 'Flagged' } } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]),
  ]);

  const countMap = new Map(counts.map((c) => [c._id, c.count]));
  const enriched = categories.map((cat) => ({
    ...cat,
    count: countMap.get(cat.name) || 0,
  }));

  res.json(enriched);
});
