import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { addToWishlist } from '../services/api';
import ReviewStars from './ReviewStars';
import './ProductCard.css';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.countInStock > 0) {
      addToCart(product, 1);
    }
  };

  return (
    <Link to={`/product/${product._id}`} className="product-card">
      <div className="product-card-image-wrapper">
        <img
          src={product.images[0] || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80'}
          alt={product.name}
          className="product-card-image"
          loading="lazy"
        />
        <div className="product-card-overlay">
          <button
            className="product-card-action"
            onClick={handleAddToCart}
            disabled={product.countInStock === 0}
            aria-label="Add to cart"
          >
            <ShoppingBag size={18} />
          </button>
          <button
            className="product-card-action"
            onClick={async (e) => {
              e.preventDefault();
              e.stopPropagation();
              if (!user) {
                toast.error('Please login to add to wishlist');
                navigate('/login');
                return;
              }
              try {
                await addToWishlist(product._id);
                toast.success('Added to wishlist');
              } catch {
                toast.error('Failed to add to wishlist');
              }
            }}
            aria-label="Add to wishlist"
          >
            <Heart size={18} />
          </button>
        </div>
        {discount > 0 && (
          <span className="product-card-badge badge-sale">-{discount}%</span>
        )}
        {product.featured && discount === 0 && (
          <span className="product-card-badge badge-featured">Featured</span>
        )}
        {product.countInStock === 0 && (
          <div className="product-card-sold-out">
            <span>Sold Out</span>
          </div>
        )}
      </div>
      <div className="product-card-info">
        <span className="product-card-category">{product.category}</span>
        <h3 className="product-card-name">{product.name}</h3>
        <ReviewStars rating={product.rating} numReviews={product.numReviews} size={14} />
        <div className="product-card-pricing">
          <span className={discount > 0 ? 'price price-sale' : 'price'}>
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="price-original">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
