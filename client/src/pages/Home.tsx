import React from 'react';
import { Link } from 'react-router-dom';
import useScrollTop from '../hooks/useScrollTop';
import HeroSection from '../components/HeroSection';
import CategorySection from '../components/CategorySection';
import FeaturedProducts from '../components/FeaturedProducts';
import TestimonialSection from '../components/TestimonialSection';
import NewsletterSection from '../components/NewsletterSection';
import './Home.css';

const Home: React.FC = () => {
  useScrollTop();

  return (
    <div className="home-page">
      <HeroSection />
      <CategorySection />
      <FeaturedProducts />

      {/* Brand Story Section */}
      <section className="brand-story section">
        <div className="container">
          <div className="brand-story-grid">
            <div className="brand-story-image">
              <img
                src="https://images.unsplash.com/photo-1487412912498-0447578fcca8?w=800&q=80"
                alt="The VELORA Story"
                loading="lazy"
              />
            </div>
            <div className="brand-story-content">
              <h2 className="brand-story-title">The VELORA Story</h2>
              <div className="brand-story-divider" />
              <p className="brand-story-text">
                Born from a passion for beauty and a commitment to quality, VELORA was created
                to empower every woman to feel confident in her own skin. Our products are
                crafted with the finest ingredients, blending science and luxury to deliver
                results you can see and feel. From our signature lipsticks to our bestselling
                skincare, every product reflects our dedication to elegance, sustainability,
                and self-expression.
              </p>
              <Link to="/shop" className="btn btn-outline">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      <TestimonialSection />
      <NewsletterSection />
    </div>
  );
};

export default Home;
