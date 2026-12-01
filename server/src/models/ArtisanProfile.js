import mongoose from 'mongoose';

const artisanProfileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    name: {
      type: String,
      required: [true, 'Artisan name is required'],
      trim: true,
    },
    brandName: {
      type: String,
      required: [true, 'Studio or workshop name is required'],
      trim: true,
    },
    craft: {
      type: String,
      required: [true, 'Primary craft discipline is required'],
      trim: true,
    },
    location: {
      type: String,
      required: [true, 'Location / region is required'],
      trim: true,
    },
    district: {
      type: String,
      default: 'Kandy',
    },
    avatar: {
      type: String,
      default: '',
    },
    coverImage: {
      type: String,
      default: '',
    },
    bio: {
      type: String,
      default: '',
    },
    story: {
      type: String,
      default: '',
    },
    yearsOfExperience: {
      type: Number,
      default: 10,
    },
    badges: {
      type: [String],
      default: ['Fair-Trade Guild'],
    },
    rating: {
      type: Number,
      default: 5.0,
      min: 0,
      max: 5,
    },
    reviewsCount: {
      type: Number,
      default: 0,
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending',
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const ArtisanProfile = mongoose.model('ArtisanProfile', artisanProfileSchema);
export default ArtisanProfile;
