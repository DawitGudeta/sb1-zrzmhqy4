import Collection from '../models/Collection.js';
import { validationResult } from 'express-validator';

export const createCollection = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, description, isPublic } = req.body;
    const collection = new Collection({
      userId: req.user._id,
      name,
      description,
      isPublic
    });

    await collection.save();
    res.status(201).json(collection);
  } catch (error) {
    next(error);
  }
};

export const getUserCollections = async (req, res, next) => {
  try {
    const userId = req.params.userId || req.user._id;
    const isOwnProfile = userId.toString() === req.user._id.toString();

    const query = isOwnProfile ? 
      { userId } : 
      { userId, isPublic: true };

    const collections = await Collection.find(query)
      .populate('videos', 'title thumbnail duration views')
      .sort({ createdAt: -1 });

    res.json(collections);
  } catch (error) {
    next(error);
  }
};

export const addVideoToCollection = async (req, res, next) => {
  try {
    const { collectionId, videoId } = req.params;
    
    const collection = await Collection.findOne({
      _id: collectionId,
      userId: req.user._id
    });

    if (!collection) {
      return res.status(404).json({ message: 'Collection not found' });
    }

    if (!collection.videos.includes(videoId)) {
      collection.videos.push(videoId);
      await collection.save();
    }

    res.json(collection);
  } catch (error) {
    next(error);
  }
};

export const removeVideoFromCollection = async (req, res, next) => {
  try {
    const { collectionId, videoId } = req.params;
    
    const collection = await Collection.findOne({
      _id: collectionId,
      userId: req.user._id
    });

    if (!collection) {
      return res.status(404).json({ message: 'Collection not found' });
    }

    collection.videos = collection.videos.filter(
      vid => vid.toString() !== videoId
    );
    await collection.save();

    res.json(collection);
  } catch (error) {
    next(error);
  }
};