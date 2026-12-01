import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
    },
    slug: {
      type: String,
      lowercase: true,
      trim: true,
    },
    artisan: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ArtisanProfile',
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    artisanName: {
      type: String,
      default: 'Master Artisan',
    },
    brandName: {
      type: String,
      default: 'LankaCraft Studio',
    },
    location: {
      type: String,
      default: 'Kandy, Central Province',
    },
    category: {
      type: String,
      required: [true, 'Heritage craft category is required'],
      trim: true,
    },
    categoryRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Category',
    },
    description: {
      type: String,
      required: [true, 'Craft story & description is required'],
    },
    price: {
      type: Number, // Base price in LKR
      required: [true, 'Price in LKR is required'],
      min: [0, 'Price cannot be negative'],
    },
    countInStock: {
      type: Number,
      required: true,
      default: 0,
      min: [0, 'Stock cannot be negative'],
    },
    image: {
      type: String,
      default: '',
    },
    images: {
      type: [String],
      default: [],
    },
    materials: {
      type: [String],
      default: [],
    },
    dimensions: {
      type: String,
      default: '',
    },
    tab: {
      type: String,
      enum: ['all', 'bestsellers', 'new', 'eco'],
      default: 'new',
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    moderationStatus: {
      type: String,
      enum: ['Approved', 'Under Review', 'Flagged'],
      default: 'Approved',
    },
    rating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

productSchema.index({ name: 'text', description: 'text', category: 'text', location: 'text' });

const Product = mongoose.model('Product', productSchema);
export default Product;
