import express from 'express';
import { body } from 'express-validator';
import { auth } from '../middleware/auth.js';
import {
  createOrder,
  getUserOrders,
  getOrderById
} from '../controllers/orderController.js';

const router = express.Router();

router.post('/', auth, [
  body('items').isArray().notEmpty(),
  body('items.*.productId').notEmpty(),
  body('items.*.quantity').isInt({ min: 1 }),
  body('shippingAddress').isObject(),
  body('shippingAddress.street').notEmpty(),
  body('shippingAddress.city').notEmpty(),
  body('shippingAddress.state').notEmpty(),
  body('shippingAddress.country').notEmpty(),
  body('shippingAddress.zipCode').notEmpty(),
  body('paymentMethod').notEmpty()
], createOrder);

router.get('/', auth, getUserOrders);
router.get('/:id', auth, getOrderById);

export default router;