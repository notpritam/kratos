import { Router } from 'express';
import { body } from 'express-validator';
import {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
} from '../controllers/wishlistController';
import { protect } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';

const router = Router();

// All wishlist routes require authentication
router.use(protect);

// @route   GET /api/wishlist
router.get('/', getWishlist);

// @route   POST /api/wishlist
router.post(
  '/',
  [body('productId').notEmpty().withMessage('Product ID is required')],
  validateRequest,
  addToWishlist
);

// @route   DELETE /api/wishlist/:productId
router.delete('/:productId', removeFromWishlist);

export default router;
