import { Router } from 'express';
import { body } from 'express-validator';
import {
  getDashboardStats,
  getAllOrders,
  updateOrderStatus,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../controllers/adminController';
import { protect, admin } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';

const router = Router();

// All admin routes require authentication + admin role
router.use(protect, admin);

// ─── Dashboard ──────────────────────────────────────────────────────────────

// @route   GET /api/admin/dashboard
router.get('/dashboard', getDashboardStats);

// ─── Orders ─────────────────────────────────────────────────────────────────

// @route   GET /api/admin/orders
router.get('/orders', getAllOrders);

// @route   PUT /api/admin/orders/:id
router.put(
  '/orders/:id',
  [
    body('status')
      .optional()
      .isIn(['Processing', 'Shipped', 'Delivered'])
      .withMessage('Invalid order status'),
  ],
  validateRequest,
  updateOrderStatus
);

// ─── Products ───────────────────────────────────────────────────────────────

// @route   POST /api/admin/products
router.post(
  '/products',
  [
    body('name').trim().notEmpty().withMessage('Product name is required'),
    body('description')
      .trim()
      .notEmpty()
      .withMessage('Description is required'),
    body('price')
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),
    body('category')
      .isIn(['Lips', 'Eyes', 'Face', 'Skincare', 'Tools', 'Sets'])
      .withMessage('Invalid category'),
    body('images')
      .isArray({ min: 1 })
      .withMessage('At least one image is required'),
    body('countInStock')
      .isInt({ min: 0 })
      .withMessage('Stock count must be a non-negative integer'),
  ],
  validateRequest,
  createProduct
);

// @route   PUT /api/admin/products/:id
router.put('/products/:id', updateProduct);

// @route   DELETE /api/admin/products/:id
router.delete('/products/:id', deleteProduct);

export default router;
