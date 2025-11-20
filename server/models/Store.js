import mongoose from 'mongoose';

const storeSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  logo: String,
  banner: String,
  categories: [{
    type: String,
    enum: ['merch', 'digital', 'course']
  }],
  subscriptionTiers: [{
    name: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    benefits: [String],
    duration: {
      type: Number, // in days
      default: 30
    }
  }],
  socialLinks: {
    website: String,
    twitter: String,
    instagram: String
  },
  metrics: {
    totalSales: {
      type: Number,
      default: 0
    },
    totalSubscribers: {
      type: Number,
      default: 0
    },
    rating: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true
});