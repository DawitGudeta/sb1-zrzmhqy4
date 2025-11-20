import express from 'express';
import { body } from 'express-validator';
import { auth } from '../middleware/auth.js';
import {
  createStore,
  getStoreByUserId,
  updateStore
} from '../controllers/storeController.js';

const router = express.Router();

router.post('/', auth, [
  body('name').trim().isLength({ min: 1, max: 100 }),
  body('description').optional().trim(),
  body('categories').isArray(),
  body('subscriptionTiers').isArray(),
  body('subscriptionTiers.*.name').notEmpty(),
  body('subscriptionTiers.*.price').isFloat({ min: 0 }),
  body('socialLinks').optional().isObject()
], createStore);

router.get('/user/:userId', getStoreByUserId);

router.patch('/', auth, [
  body('name').optional().trim().isLength({ min: 1, max: 100 }),
  body('description').optional().trim(),
  body('categories').optional().isArray(),
  body('subscriptionTiers').optional().isArray(),
  body('socialLinks').optional().isObject()
], updateStore);

export default router;