import mongoose from 'mongoose';

const settingsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  notifications: {
    email: {
      type: Boolean,
      default: true
    },
    push: {
      type: Boolean,
      default: true
    },
    subscriptions: {
      type: Boolean,
      default: true
    },
    mentions: {
      type: Boolean,
      default: true
    }
  },
  privacy: {
    showEmail: {
      type: Boolean,
      default: false
    },
    showLibrary: {
      type: Boolean,
      default: true
    },
    showSubscriptions: {
      type: Boolean,
      default: true
    }
  },
  theme: {
    type: String,
    enum: ['light', 'dark', 'system'],
    default: 'system'
  },
  language: {
    type: String,
    default: 'en'
  },
  streamSettings: {
    quality: {
      type: String,
      enum: ['auto', '1080p', '720p', '480p'],
      default: 'auto'
    },
    chat: {
      enabled: {
        type: Boolean,
        default: true
      },
      slowMode: {
        type: Boolean,
        default: false
      }
    }
  }
}, {
  timestamps: true
});