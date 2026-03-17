import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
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
                alt="VELORA brand story"
                loading="lazy"
              />
              <div className="brand-story-image-accent" />
            </div>
            <div className="brand-story-content">
              <span className="brand-story-label">Our Story</span>
              <h2 className="brand-story-title">
                Born from a Passion for Beauty
              </h2>
              <div className="brand-story-divider" />
              <p className="brand-story-text">
                VELORA was born from a simple yet powerful belief: that every woman deserves
                access to truly exceptional beauty products. Founded in the heart of New York,
                our journey began with a quest to bridge the gap between luxury and everyday beauty.
              </p>
              <p className="brand-story-text">
                Each product in our collection is meticulously crafted using the finest ingredients
                sourced from around the globe. From the velvety textures of our lipsticks to the
                skin-nourishing formulas of our skincare line, every detail is designed to make you
                feel extraordinary.
              </p>
              <p className="brand-story-text">
                We believe beauty is not about conforming — it is about expressing the most authentic
                version of yourself. VELORA is here to empower that expression, one luxurious product
                at a time.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Discover Our Collection
                <ArrowRight size={16} />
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
