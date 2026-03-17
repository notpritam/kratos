import { Router } from 'express';
import { body } from 'express-validator';
import {
  createReview,
  getProductReviews,
} from '../controllers/reviewController';
import { protect } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';

const router = Router();

// @route   GET /api/reviews/:productId
router.get('/:productId', getProductReviews);

// @route   POST /api/reviews
router.post(
  '/',
  protect,
  [
    body('productId').notEmpty().withMessage('Product ID is required'),
    body('rating')
      .isInt({ min: 1, max: 5 })
      .withMessage('Rating must be between 1 and 5'),
    body('comment').trim().notEmpty().withMessage('Comment is required'),
  ],
  validateRequest,
  createReview
);

export default router;
