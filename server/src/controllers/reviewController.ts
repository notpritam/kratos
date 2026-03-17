import { Response, NextFunction } from 'express';
import Review from '../models/Review';
import Product from '../models/Product';
import { AuthRequest } from '../types';

/**
 * @desc    Create a product review
 * @route   POST /api/reviews
 * @access  Private
 */
export const createReview = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { productId, rating, comment } = req.body;

    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    // Check if user already reviewed this product
    const existingReview = await Review.findOne({
      user: req.user!._id,
      product: productId,
    });

    if (existingReview) {
      res
        .status(400)
        .json({ message: 'You have already reviewed this product' });
      return;
    }

    const review = await Review.create({
      user: req.user!._id,
      product: productId,
      name: req.user!.name,
      rating: Number(rating),
      comment,
    });

    // Update product rating and numReviews
    const allReviews = await Review.find({ product: productId });
    const numReviews = allReviews.length;
    const avgRating =
      allReviews.reduce((sum, r) => sum + r.rating, 0) / numReviews;

    await Product.findByIdAndUpdate(productId, {
      rating: Math.round(avgRating * 10) / 10,
      numReviews,
    });

    res.status(201).json(review);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all reviews for a product
 * @route   GET /api/reviews/:productId
 * @access  Public
 */
export const getProductReviews = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const reviews = await Review.find({ product: req.params.productId })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    next(error);
  }
};
