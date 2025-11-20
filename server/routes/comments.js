import express from 'express';
import { body } from 'express-validator';
import { auth } from '../middleware/auth.js';
import {
  createComment,
  getVideoComments,
  likeComment,
  replyToComment
} from '../controllers/commentController.js';

const router = express.Router();

router.post('/', auth, [
  body('videoId').notEmpty(),
  body('content').trim().isLength({ min: 1, max: 500 })
], createComment);

router.get('/video/:videoId', getVideoComments);

router.post('/:commentId/like', auth, likeComment);

router.post('/:commentId/reply', auth, [
  body('content').trim().isLength({ min: 1, max: 500 })
], replyToComment);

export default router;