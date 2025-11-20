import Subscription from '../models/Subscription.js';
import Store from '../models/Store.js';
import { validationResult } from 'express-validator';

export const subscribe = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { creatorId, tier } = req.body;
    
    // Check if store exists and subscription tier is valid
    const store = await Store.findOne({ userId: creatorId });
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    const tierExists = store.subscriptionTiers.find(t => t.name === tier);
    if (!tierExists) {
      return res.status(400).json({ message: 'Invalid subscription tier' });
    }

    // Create or update subscription
    const subscription = await Subscription.findOneAndUpdate(
      { subscriberId: req.user._id, creatorId },
      {
        tier,
        status: 'active',
        renewalDate: new Date(Date.now() + tierExists.duration * 24 * 60 * 60 * 1000)
      },
      { upsert: true, new: true }
    );

    // Update store metrics
    store.metrics.totalSubscribers += 1;
    await store.save();

    res.json(subscription);
  } catch (error) {
    next(error);
  }
};

export const getSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find({ subscriberId: req.user._id })
      .populate('creatorId', 'username avatar')
      .sort({ createdAt: -1 });

    res.json(subscriptions);
  } catch (error) {
    next(error);
  }
};

export const cancelSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findOne({
      _id: req.params.id,
      subscriberId: req.user._id
    });

    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }

    subscription.status = 'cancelled';
    subscription.cancelledAt = new Date();
    await subscription.save();

    // Update store metrics
    const store = await Store.findOne({ userId: subscription.creatorId });
    if (store) {
      store.metrics.totalSubscribers -= 1;
      await store.save();
    }

    res.json(subscription);
  } catch (error) {
    next(error);
  }
};