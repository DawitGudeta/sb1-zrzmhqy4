import express from 'express';
import { body } from 'express-validator';
import { auth } from '../middleware/auth.js';
import {
  subscribe,
  getSubscriptions,
  cancelSubscription
} from '../controllers/subscriptionController.js';

const router = express.Router();

router.post('/', auth, [
  body('creatorId').notEmpty(),
  body('tier').notEmpty()
], subscribe);

router.get('/', auth, getSubscriptions);
router.post('/:id/cancel', auth, cancelSubscription);

export default router;