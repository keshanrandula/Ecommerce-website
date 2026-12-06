import mongoose from 'mongoose';

const craftRegionSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    name: {
      type: String,
      required: [true, 'Region or city name is required'],
      trim: true,
    },
    province: {
      type: String,
      required: [true, 'Province is required'],
      trim: true,
    },
    coords: {
      x: { type: Number, required: true, min: 20, max: 300 },
      y: { type: Number, required: true, min: 20, max: 400 },
    },
    tagline: {
      type: String,
      default: 'Sri Lankan Regional Craft Heritage',
      trim: true,
    },
    description: {
      type: String,
      default: 'Authentic handcrafted creations from verified village workshops in this region.',
      trim: true,
    },
    signatureCrafts: {
      type: [String],
      default: ['Traditional Handicrafts'],
    },
    categoryFilter: {
      type: String,
      default: 'All',
      trim: true,
    },
    keywords: {
      type: [String],
      default: [],
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const CraftRegion = mongoose.model('CraftRegion', craftRegionSchema);
export default CraftRegion;
