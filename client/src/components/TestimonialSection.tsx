import React from 'react';
import ReviewStars from './ReviewStars';
import './TestimonialSection.css';

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      "VELORA's foundation is absolutely divine. It blends like a dream and lasts all day without touch-ups. Best I've ever used!",
    author: 'Sarah M.',
    rating: 5,
  },
  {
    id: 2,
    quote:
      'The Shimmer Eyeshadow Palette is stunning. The pigmentation is incredible and the shades are so versatile.',
    author: 'Emily R.',
    rating: 5,
  },
  {
    id: 3,
    quote:
      "I'm obsessed with their skincare line. The Hydra Glow Serum transformed my skin in just two weeks!",
    author: 'Jessica L.',
    rating: 5,
  },
];

const TestimonialSection: React.FC = () => {
  return (
    <section className="testimonials-section section">
      <div className="container">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">
          Real reviews from real customers who love VELORA
        </p>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="testimonial-quote-icon">&ldquo;</div>
              <div className="testimonial-stars">
                <ReviewStars rating={t.rating} showCount={false} size={16} />
              </div>
              <p className="testimonial-text">{t.quote}</p>
              <div className="testimonial-author">
                <div>
                  <div className="testimonial-name">{t.author}</div>
                  <div className="testimonial-role">
                    <span className="testimonial-verified-dot" />
                    Verified Buyer
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
