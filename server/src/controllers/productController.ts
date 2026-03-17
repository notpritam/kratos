import { Request, Response, NextFunction } from 'express';
import Product from '../models/Product';
import Review from '../models/Review';

/**
 * @desc    Get all products with filtering, search, sort, pagination
 * @route   GET /api/products
 * @access  Public
 */
export const getProducts = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;
    const skip = (page - 1) * limit;

    // Build filter object
    const filter: Record<string, unknown> = {};

    // Category filter
    if (req.query.category) {
      filter.category = req.query.category;
    }

    // Search filter (regex on name)
    if (req.query.search) {
      filter.name = { $regex: req.query.search as string, $options: 'i' };
    }

    // Price range filter
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) {
        (filter.price as Record<string, number>).$gte = parseFloat(
          req.query.minPrice as string
        );
      }
      if (req.query.maxPrice) {
        (filter.price as Record<string, number>).$lte = parseFloat(
          req.query.maxPrice as string
        );
      }
    }

    // Featured filter
    if (req.query.featured === 'true') {
      filter.featured = true;
    }

    // Build sort object
    let sort: Record<string, 1 | -1> = { createdAt: -1 };
    if (req.query.sort) {
      switch (req.query.sort) {
        case 'price_asc':
          sort = { price: 1 };
          break;
        case 'price_desc':
          sort = { price: -1 };
          break;
        case 'rating':
          sort = { rating: -1 };
          break;
        case 'newest':
          sort = { createdAt: -1 };
          break;
        case 'name_asc':
          sort = { name: 1 };
          break;
        case 'name_desc':
          sort = { name: -1 };
          break;
        default:
          sort = { createdAt: -1 };
      }
    }

    const total = await Product.countDocuments(filter);
    const products = await Product.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    res.json({
      products,
      page,
      pages: Math.ceil(total / limit),
      total,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get single product by ID with reviews
 * @route   GET /api/products/:id
 * @access  Public
 */
export const getProductById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    // Fetch reviews for this product
    const reviews = await Review.find({ product: product._id })
      .populate('user', 'name')
      .sort({ createdAt: -1 });

    res.json({
      ...product.toObject(),
      reviews,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get all distinct categories
 * @route   GET /api/products/categories
 * @access  Public
 */
export const getCategories = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const categories = await Product.distinct('category');
    res.json(categories);
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get featured products
 * @route   GET /api/products/featured
 * @access  Public
 */
export const getFeaturedProducts = async (
  _req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const products = await Product.find({ featured: true })
      .sort({ createdAt: -1 })
      .limit(8);
    res.json(products);
  } catch (error) {
    next(error);
  }
};
