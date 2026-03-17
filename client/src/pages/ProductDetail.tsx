import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Minus, Plus, Heart, Star } from 'lucide-react';
import toast from 'react-hot-toast';
import useScrollTop from '../hooks/useScrollTop';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import {
  getProductById,
  getProductReviews,
  createReview,
  addToWishlist,
} from '../services/api';
import type { Product, Review } from '../types';
import ReviewStars from '../components/ReviewStars';
import './ProductDetail.css';

const ProductDetail: React.FC = () => {
  useScrollTop();

  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [quantity, setQuantity] = useState(1);

  // Review form state
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewHover, setReviewHover] = useState(0);
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      setLoading(true);
      setError('');
      try {
        const data = await getProductById(id);
        setProduct(data);
      } catch {
        setError('Failed to load product. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    const fetchReviews = async () => {
      if (!id) return;
      try {
        const data = await getProductReviews(id);
        setReviews(data);
      } catch {
        setReviews([]);
      }
    };
    fetchReviews();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    if (product.countInStock === 0) {
      toast.error('This product is out of stock');
      return;
    }
    addToCart(product, quantity);
  };

  const handleAddToWishlist = async () => {
    if (!product) return;
    if (!user) {
      toast.error('Please login to add items to your wishlist');
      return;
    }
    try {
      await addToWishlist(product._id);
      toast.success('Added to wishlist');
    } catch {
      toast.error('Failed to add to wishlist');
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !user) return;
    if (reviewRating === 0) {
      toast.error('Please select a rating');
      return;
    }
    if (!reviewComment.trim()) {
      toast.error('Please write a comment');
      return;
    }
    setSubmittingReview(true);
    try {
      const newReview = await createReview({
        productId: id,
        rating: reviewRating,
        comment: reviewComment.trim(),
      });
      setReviews((prev) => [newReview, ...prev]);
      setReviewComment('');
      setReviewRating(0);
      toast.success('Review submitted successfully!');
    } catch (err: unknown) {
      const error = err as { response?: { data?: { message?: string } } };
      toast.error(
        error.response?.data?.message ||
          'Failed to submit review. You may have already reviewed this product.'
      );
    } finally {
      setSubmittingReview(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="product-detail-page">
        <div className="loader">
          <div className="spinner" />
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-detail-page">
        <div className="container">
          <div className="empty-state">
            <h2>Product Not Found</h2>
            <p>{error || 'The product you are looking for does not exist.'}</p>
            <Link to="/shop" className="btn btn-primary">
              Back to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span className="separator">/</span>
          <Link to="/shop">Shop</Link>
          <span className="separator">/</span>
          <Link to={`/shop/${product.category}`}>{product.category}</Link>
          <span className="separator">/</span>
          <span>{product.name}</span>
        </nav>

        {/* Product Details */}
        <div className="product-detail-grid">
          {/* Left: Image */}
          <div className="product-detail-image-wrapper">
            <img
              src={
                product.images[0] ||
                'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80'
              }
              alt={product.name}
              className="product-detail-image"
            />
            {discount > 0 && (
              <span className="badge badge-sale product-detail-badge">
                -{discount}%
              </span>
            )}
          </div>

          {/* Right: Info */}
          <div className="product-detail-info">
            <span className="product-detail-category">{product.category}</span>
            <h1 className="product-detail-name">{product.name}</h1>

            <div className="product-detail-rating">
              <ReviewStars rating={product.rating} showCount={false} size={18} />
              <a href="#reviews" className="product-detail-reviews-link">
                ({product.numReviews} reviews)
              </a>
            </div>

            <div className="product-detail-pricing">
              <span
                className={`product-detail-price${discount > 0 ? ' sale' : ''}`}
              >
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <span className="product-detail-original-price">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                  <span className="product-detail-save-badge">Save {discount}%</span>
                </>
              )}
            </div>

            <p className="product-detail-description">{product.description}</p>

            {/* Quantity */}
            <div className="product-detail-quantity">
              <span className="product-detail-quantity-label">Quantity</span>
              <div className="product-detail-quantity-controls">
                <button
                  className="product-detail-qty-btn"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="product-detail-qty-value">{quantity}</span>
                <button
                  className="product-detail-qty-btn"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.countInStock, q + 1))
                  }
                  disabled={quantity >= product.countInStock}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="product-detail-actions">
              <button
                className="btn btn-primary btn-lg product-detail-add-cart"
                onClick={handleAddToCart}
                disabled={product.countInStock === 0}
              >
                {product.countInStock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button
                className="btn btn-outline product-detail-wishlist-btn"
                onClick={handleAddToWishlist}
              >
                <Heart size={18} />
                Add to Wishlist
              </button>
            </div>

            {/* Stock Status */}
            <div className="product-detail-stock">
              {product.countInStock > 0 ? (
                <span className="product-detail-in-stock">
                  &#10003; In Stock ({product.countInStock} available)
                </span>
              ) : (
                <span className="product-detail-out-of-stock">Out of Stock</span>
              )}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section id="reviews" className="product-detail-reviews-section">
          <h2 className="product-detail-reviews-heading">
            Customer Reviews ({reviews.length})
          </h2>
          <div className="divider" style={{ margin: '16px 0 40px 0' }} />

          {/* Write a Review */}
          {user ? (
            <div className="product-detail-review-form-card">
              <h3 className="product-detail-review-form-title">Write a Review</h3>
              <form onSubmit={handleSubmitReview}>
                <div className="product-detail-review-rating-selector">
                  <span className="form-label">Your Rating</span>
                  <div className="product-detail-review-stars-selector">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className="product-detail-review-star-btn"
                        onMouseEnter={() => setReviewHover(star)}
                        onMouseLeave={() => setReviewHover(0)}
                        onClick={() => setReviewRating(star)}
                      >
                        <Star
                          size={24}
                          fill={
                            star <= (reviewHover || reviewRating)
                              ? 'var(--color-accent)'
                              : 'none'
                          }
                          color={
                            star <= (reviewHover || reviewRating)
                              ? 'var(--color-accent)'
                              : 'var(--color-border)'
                          }
                          strokeWidth={1.5}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="review-comment">
                    Your Review
                  </label>
                  <textarea
                    id="review-comment"
                    className="form-textarea"
                    placeholder="Share your experience with this product..."
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    rows={4}
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submittingReview}
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            </div>
          ) : (
            <div className="product-detail-review-login-prompt">
              <p>
                <Link to="/login" className="text-link">
                  Login to write a review
                </Link>
              </p>
            </div>
          )}

          {/* Review List */}
          <div className="product-detail-reviews-list">
            {reviews.length === 0 ? (
              <p className="product-detail-reviews-empty">
                No reviews yet. Be the first to review this product!
              </p>
            ) : (
              reviews.map((review) => (
                <div key={review._id} className="product-detail-review-card">
                  <div className="product-detail-review-header">
                    <div className="product-detail-review-author">
                      <div>
                        <div className="product-detail-review-name">{review.name}</div>
                        <div className="product-detail-review-date">
                          {formatDate(review.createdAt)}
                        </div>
                      </div>
                    </div>
                    <ReviewStars rating={review.rating} showCount={false} size={14} />
                  </div>
                  <p className="product-detail-review-comment">{review.comment}</p>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProductDetail;
