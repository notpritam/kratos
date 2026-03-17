import { Router } from 'express';
import {
  getProducts,
  getProductById,
  getCategories,
  getFeaturedProducts,
} from '../controllers/productController';

const router = Router();

// @route   GET /api/products/categories
router.get('/categories', getCategories);

// @route   GET /api/products/featured
router.get('/featured', getFeaturedProducts);

// @route   GET /api/products
router.get('/', getProducts);

// @route   GET /api/products/:id
router.get('/:id', getProductById);

export default router;
