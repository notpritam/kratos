import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './HeroSection.css';

const HeroSection: React.FC = () => {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1600&q=80"
          alt="Luxury beauty products"
          className="hero-bg-image"
        />
        <div className="hero-overlay" />
      </div>
      <div className="hero-content">
        <span className="hero-label">New Collection 2026</span>
        <h1 className="hero-title">
          Elevate Your
          <br />
          <span className="hero-title-accent">Natural Beauty</span>
        </h1>
        <p className="hero-subtitle">
          Discover our curated collection of premium cosmetics, crafted with the finest
          ingredients to enhance your natural radiance.
        </p>
        <div className="hero-actions">
          <Link to="/shop" className="btn btn-accent btn-lg">
            Shop Now
            <ArrowRight size={18} />
          </Link>
          <Link to="/shop/Sets" className="btn btn-outline-white btn-lg">
            View Collections
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
