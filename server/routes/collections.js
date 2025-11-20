import express from 'express';
import { body } from 'express-validator';
import { auth } from '../middleware/auth.js';
import {
  createCollection,
  getUserCollections,
  addVideoToCollection,
  removeVideoFromCollection
} from '../controllers/collectionController.js';

const router = express.Router();

router.post('/', auth, [
  body('name').trim().isLength({ min: 1, max: 100 }),
  body('description').optional().trim().isLength({ max: 500 }),
  body('isPublic').optional().isBoolean()
], createCollection);

router.get('/', auth, getUserCollections);
router.get('/user/:userId', auth, getUserCollections);

router.post('/:collectionId/videos/:videoId', auth, addVideoToCollection);
router.delete('/:collectionId/videos/:videoId', auth, removeVideoFromCollection);

export default router;