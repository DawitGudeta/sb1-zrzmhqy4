import express from 'express';
import { body } from 'express-validator';
import { auth } from '../middleware/auth.js';
import {
  createProduct,
  getProducts,
  getProductById
} from '../controllers/productController.js';

const router = express.Router();

router.post('/', auth, [
  body('title').trim().isLength({ min: 1, max: 100 }),
  body('description').trim().isLength({ min: 1 }),
  body('price').isFloat({ min: 0 }),
  body('category').isIn(['merch', 'digital', 'course']),
  body('stock').isInt({ min: 0 }),
  body('images').isArray().notEmpty()
], createProduct);

router.get('/', getProducts);
router.get('/:id', getProductById);

export default router;