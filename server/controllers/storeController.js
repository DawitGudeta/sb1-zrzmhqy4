import Store from '../models/Store.js';
import { validationResult } from 'express-validator';

export const createStore = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const storeExists = await Store.findOne({ userId: req.user._id });
    if (storeExists) {
      return res.status(400).json({ message: 'User already has a store' });
    }

    const { name, description, categories, subscriptionTiers, socialLinks } = req.body;
    const store = new Store({
      userId: req.user._id,
      name,
      description,
      categories,
      subscriptionTiers,
      socialLinks
    });

    await store.save();
    res.status(201).json(store);
  } catch (error) {
    next(error);
  }
};

export const getStoreByUserId = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const store = await Store.findOne({ userId })
      .populate('userId', 'username avatar');

    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    res.json(store);
  } catch (error) {
    next(error);
  }
};

export const updateStore = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const store = await Store.findOne({ userId: req.user._id });
    if (!store) {
      return res.status(404).json({ message: 'Store not found' });
    }

    const updates = req.body;
    Object.keys(updates).forEach(key => {
      store[key] = updates[key];
    });

    await store.save();
    res.json(store);
  } catch (error) {
    next(error);
  }
};