import Product from '../models/Product.js';
import { validationResult } from 'express-validator';

export const createProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, price, category, stock, images } = req.body;
    const product = new Product({
      title,
      description,
      price,
      category,
      stock,
      images,
      sellerId: req.user._id
    });

    await product.save();
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const { category, sellerId } = req.query;
    const query = {};
    
    if (category) query.category = category;
    if (sellerId) query.sellerId = sellerId;

    const products = await Product.find(query)
      .populate('sellerId', 'username avatar')
      .sort({ createdAt: -1 });

    res.json(products);
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('sellerId', 'username avatar')
      .populate('reviews.userId', 'username avatar');

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json(product);
  } catch (error) {
    next(error);
  }
};