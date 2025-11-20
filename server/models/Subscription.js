import mongoose from 'mongoose';

const subscriptionSchema = new mongoose.Schema({
  subscriberId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  creatorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tier: {
    type: String,
    enum: ['free', 'basic', 'premium'],
    default: 'free'
  },
  status: {
    type: String,
    enum: ['active', 'cancelled', 'expired'],
    default: 'active'
  },
  notifications: {
    type: Boolean,
    default: true
  },
  renewalDate: Date,
  cancelledAt: Date
}, {
  timestamps: true
});

// Ensure a user can't subscribe to the same creator multiple times
subscriptionSchema.index({ subscriberId: 1, creatorId: 1 }, { unique: true });