import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import useScrollTop from '../hooks/useScrollTop';
import { getWishlist } from '../services/api';
import type { Product } from '../types';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

const Wishlist: React.FC = () => {
  useScrollTop();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWishlist = async () => {
      try {
        const data = await getWishlist();
        setProducts(data);
      } catch {
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchWishlist();
  }, []);

  return (
    <div className="wishlist-page">
      <div className="page-header">
        <h1>My Wishlist</h1>
        {!loading && products.length > 0 && (
          <p>{products.length} {products.length === 1 ? 'item' : 'items'} saved</p>
        )}
      </div>
      <div className="container">
        {loading ? (
          <div className="loader">
            <div className="spinner" />
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="wishlist-empty-icon">
              <Heart size={64} strokeWidth={1} />
            </div>
            <h2>Your Wishlist is Empty</h2>
            <p>Save your favorite products to your wishlist and come back to them later.</p>
            <Link to="/shop" className="btn btn-primary">
              Discover Products
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            <div className="product-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;
