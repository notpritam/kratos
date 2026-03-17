import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CategorySection.css';

const categories = [
  {
    name: 'Lips',
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=600&q=80',
    description: 'Bold & Beautiful',
  },
  {
    name: 'Eyes',
    image: 'https://images.unsplash.com/photo-1512207576165-f39204a65b11?w=600&q=80',
    description: 'Mesmerizing Looks',
  },
  {
    name: 'Face',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80',
    description: 'Flawless Finish',
  },
  {
    name: 'Skincare',
    image: 'https://images.unsplash.com/photo-1570194065650-d99fb4b38b17?w=600&q=80',
    description: 'Glow From Within',
  },
  {
    name: 'Tools',
    image: 'https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=600&q=80',
    description: 'Pro Essentials',
  },
  {
    name: 'Sets',
    image: 'https://images.unsplash.com/photo-1583241800698-e8ab01830a07?w=600&q=80',
    description: 'Curated Collections',
  },
];

const CategorySection: React.FC = () => {
  return (
    <section className="categories-section section">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle">
          Explore our carefully curated collections designed to bring out your best
        </p>
        <div className="categories-grid">
          {categories.map((cat) => (
            <Link key={cat.name} to={`/shop/${cat.name}`} className="category-card">
              <div className="category-card-image">
                <img src={cat.image} alt={cat.name} loading="lazy" />
                <div className="category-card-overlay" />
              </div>
              <div className="category-card-content">
                <span className="category-card-desc">{cat.description}</span>
                <h3 className="category-card-name">{cat.name}</h3>
                <span className="category-card-link">
                  Shop Now <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
