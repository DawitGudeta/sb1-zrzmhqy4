import Video from '../models/Video.js';
import { validationResult } from 'express-validator';

export const uploadVideo = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, tags } = req.body;
    const { videoFile, thumbnail } = req.files;

    const video = new Video({
      userId: req.user._id,
      title,
      description,
      videoUrl: videoFile[0].path,
      thumbnail: thumbnail[0].path,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
    });

    await video.save();
    res.status(201).json(video);
  } catch (error) {
    next(error);
  }
};

export const getVideos = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const videos = await Video.find()
      .populate('userId', 'username avatar')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Video.countDocuments();

    res.json({
      videos,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      totalVideos: total,
    });
  } catch (error) {
    next(error);
  }
};