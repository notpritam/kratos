import { Router } from 'express';
import { body } from 'express-validator';
import {
  createOrder,
  getMyOrders,
  getOrderById,
} from '../controllers/orderController';
import { protect } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';

const router = Router();

// All order routes require authentication
router.use(protect);

// @route   POST /api/orders
router.post(
  '/',
  [
    body('items')
      .isArray({ min: 1 })
      .withMessage('Order must contain at least one item'),
    body('shippingAddress.address')
      .notEmpty()
      .withMessage('Shipping address is required'),
    body('shippingAddress.city').notEmpty().withMessage('City is required'),
    body('shippingAddress.postalCode')
      .notEmpty()
      .withMessage('Postal code is required'),
    body('shippingAddress.country')
      .notEmpty()
      .withMessage('Country is required'),
    body('totalPrice')
      .isFloat({ min: 0 })
      .withMessage('Total price must be a positive number'),
  ],
  validateRequest,
  createOrder
);

// @route   GET /api/orders/my
router.get('/my', getMyOrders);

// @route   GET /api/orders/:id
router.get('/:id', getOrderById);

export default router;
