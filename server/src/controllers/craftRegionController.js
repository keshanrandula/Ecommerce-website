import CraftRegion from '../models/CraftRegion.js';
import Product from '../models/Product.js';
import ArtisanProfile from '../models/ArtisanProfile.js';
import {
  SRI_LANKA_CITY_COORDS,
  DEFAULT_CRAFT_REGIONS,
} from '../utils/sriLankaCities.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

const toSlug = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

/**
 * Ensures initial default craft regions exist on first run.
 */
const ensureDefaultRegions = async () => {
  const count = await CraftRegion.countDocuments();
  if (count === 0) {
    await CraftRegion.insertMany(DEFAULT_CRAFT_REGIONS);
  }
};

/**
 * Auto-detects Sri Lankan cities from Products & Artisans that are not yet saved as CraftRegions.
 */
const detectUnmappedLocations = async (existingRegions) => {
  const [products, artisans] = await Promise.all([
    Product.find({ moderationStatus: { $ne: 'Flagged' } })
      .select('location category')
      .lean(),
    ArtisanProfile.find({ status: 'Approved' })
      .select('location region craft')
      .lean(),
  ]);

  const existingSlugs = new Set(existingRegions.map((r) => r.slug));
  const existingKeywords = new Set(
    existingRegions.flatMap((r) => [
      r.name.toLowerCase(),
      ...(r.keywords || []).map((k) => k.toLowerCase()),
    ])
  );

  const detectedMap = new Map();

  const inspectLocation = (rawLoc, craftHint) => {
    const loc = String(rawLoc || '').toLowerCase();
    if (!loc) return;

    for (const city of SRI_LANKA_CITY_COORDS) {
      if (existingSlugs.has(city.slug) || detectedMap.has(city.slug)) continue;

      const matched = city.keywords.some((kw) => loc.includes(kw));
      const alreadyCovered = city.keywords.some((kw) => existingKeywords.has(kw));
      if (matched && !alreadyCovered) {
        detectedMap.set(city.slug, {
          id: city.slug,
          slug: city.slug,
          name: city.name,
          province: city.province,
          coords: city.coords,
          tagline: city.tagline,
          description: `Auto-detected craft hub from active ${craftHint || 'artisan'} listings in ${city.name}.`,
          signatureCrafts: craftHint ? [craftHint] : ['Regional Handicrafts'],
          categoryFilter: craftHint || 'All',
          keywords: city.keywords,
          isActive: true,
          isAutoDetected: true,
        });
      }
    }
  };

  products.forEach((p) => inspectLocation(p.location, p.category));
  artisans.forEach((a) => inspectLocation(`${a.location || ''} ${a.region || ''}`, a.craft));

  return Array.from(detectedMap.values());
};

/**
 * @desc    Fetch all active Craft Map regions (DB + auto-detected locations)
 * @route   GET /api/craft-regions
 * @access  Public
 */
export const getCraftRegions = asyncHandler(async (req, res) => {
  await ensureDefaultRegions();

  const filter = req.query.includeInactive === 'true' ? {} : { isActive: true };
  const savedRegions = await CraftRegion.find(filter).sort('createdAt').lean();

  const formattedSaved = savedRegions.map((r) => ({
    ...r,
    id: r.slug,
    isAutoDetected: false,
  }));

  const autoDetected = await detectUnmappedLocations(formattedSaved);
  res.json([...formattedSaved, ...autoDetected]);
});

/**
 * @desc    Get Sri Lankan city presets with SVG coordinates for Admin Map Editor
 * @route   GET /api/craft-regions/presets
 * @access  Private (admin)
 */
export const getCityPresets = asyncHandler(async (req, res) => {
  res.json(SRI_LANKA_CITY_COORDS);
});

/**
 * @desc    Create a new Craft Map region/city
 * @route   POST /api/craft-regions
 * @access  Private (admin)
 */
export const createCraftRegion = asyncHandler(async (req, res) => {
  const {
    name,
    province,
    coords,
    tagline,
    description,
    signatureCrafts,
    categoryFilter,
    keywords,
  } = req.body;

  if (!name || !province || coords?.x === undefined || coords?.y === undefined) {
    res.status(400);
    throw new Error('Name, province, and map coordinates (x, y) are required');
  }

  const slug = toSlug(req.body.slug || name);
  const existing = await CraftRegion.findOne({ slug });
  if (existing) {
    res.status(400);
    throw new Error('A Craft Map region with this name already exists');
  }

  const parsedCrafts = Array.isArray(signatureCrafts)
    ? signatureCrafts
    : String(signatureCrafts || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  const parsedKeywords = Array.isArray(keywords)
    ? keywords
    : String(keywords || name)
        .split(',')
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean);

  const region = await CraftRegion.create({
    slug,
    name: name.trim(),
    province: province.trim(),
    coords: {
      x: Number(coords.x),
      y: Number(coords.y),
    },
    tagline: tagline?.trim() || `${name.trim()} Craft Heritage`,
    description:
      description?.trim() ||
      `Authentic handcrafted works and master workshops in ${name.trim()}.`,
    signatureCrafts: parsedCrafts.length > 0 ? parsedCrafts : ['Traditional Handicrafts'],
    categoryFilter: categoryFilter?.trim() || 'All',
    keywords: parsedKeywords,
  });

  res.status(201).json({ ...region.toObject(), id: region.slug });
});

/**
 * @desc    Update an existing Craft Map region/city
 * @route   PUT /api/craft-regions/:id
 * @access  Private (admin)
 */
export const updateCraftRegion = asyncHandler(async (req, res) => {
  const region = await CraftRegion.findById(req.params.id);
  if (!region) {
    res.status(404);
    throw new Error('Craft Map region not found');
  }

  const {
    name,
    province,
    coords,
    tagline,
    description,
    signatureCrafts,
    categoryFilter,
    keywords,
    isActive,
  } = req.body;

  if (name !== undefined) region.name = name.trim();
  if (province !== undefined) region.province = province.trim();
  if (coords?.x !== undefined && coords?.y !== undefined) {
    region.coords = { x: Number(coords.x), y: Number(coords.y) };
  }
  if (tagline !== undefined) region.tagline = tagline.trim();
  if (description !== undefined) region.description = description.trim();
  if (categoryFilter !== undefined) region.categoryFilter = categoryFilter.trim();
  if (isActive !== undefined) region.isActive = Boolean(isActive);

  if (signatureCrafts !== undefined) {
    region.signatureCrafts = Array.isArray(signatureCrafts)
      ? signatureCrafts
      : String(signatureCrafts)
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean);
  }

  if (keywords !== undefined) {
    region.keywords = Array.isArray(keywords)
      ? keywords
      : String(keywords)
          .split(',')
          .map((s) => s.trim().toLowerCase())
          .filter(Boolean);
  }

  const updated = await region.save();
  res.json({ ...updated.toObject(), id: updated.slug });
});

/**
 * @desc    Delete a Craft Map region/city
 * @route   DELETE /api/craft-regions/:id
 * @access  Private (admin)
 */
export const deleteCraftRegion = asyncHandler(async (req, res) => {
  const region = await CraftRegion.findById(req.params.id);
  if (!region) {
    res.status(404);
    throw new Error('Craft Map region not found');
  }

  await region.deleteOne();
  res.json({ message: 'Craft Map region removed', id: req.params.id });
});
