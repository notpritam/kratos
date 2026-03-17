import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import './Footer.css';

const shopLinks = [
  { label: 'Lips', path: '/shop/Lips' },
  { label: 'Eyes', path: '/shop/Eyes' },
  { label: 'Face', path: '/shop/Face' },
  { label: 'Skincare', path: '/shop/Skincare' },
  { label: 'Tools', path: '/shop/Tools' },
  { label: 'Sets', path: '/shop/Sets' },
];

const accountLinks = [
  { label: 'Login', path: '/login' },
  { label: 'My Orders', path: '/orders' },
  { label: 'Wishlist', path: '/wishlist' },
  { label: 'Track Order', path: '/orders' },
];

const helpLinks = [
  { label: 'Contact Us', path: '/contact' },
  { label: 'Shipping Info', path: '/shipping' },
  { label: 'Returns', path: '/returns' },
  { label: 'FAQ', path: '/faq' },
];

const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      toast.success('Thank you for subscribing!');
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      {/* Top section */}
      <div className="footer-top">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-brand-logo">
              VELORA
            </Link>
            <p className="footer-brand-tagline">Elevate Your Beauty</p>
            <p className="footer-brand-text">
              Discover luxury beauty products crafted with the finest ingredients.
              VELORA brings you premium cosmetics designed to enhance your natural
              radiance and empower your confidence.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="footer-column-title">Shop</h4>
            <div className="footer-links">
              {shopLinks.map((link) => (
                <Link key={link.path} to={link.path} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Account */}
          <div>
            <h4 className="footer-column-title">Account</h4>
            <div className="footer-links">
              {accountLinks.map((link) => (
                <Link key={link.label} to={link.path} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Help */}
          <div>
            <h4 className="footer-column-title">Help</h4>
            <div className="footer-links">
              {helpLinks.map((link) => (
                <Link key={link.label} to={link.path} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="footer-newsletter">
        <div className="footer-newsletter-inner">
          <div className="footer-newsletter-text">
            <h3>Subscribe to our newsletter</h3>
            <p>Get the latest on new arrivals, trends, and exclusive offers.</p>
          </div>
          <form className="footer-newsletter-form" onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              className="footer-newsletter-input"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="footer-newsletter-btn">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p className="footer-copyright">
          &copy; {new Date().getFullYear()} VELORA. All rights reserved.
        </p>
        <div className="footer-payments">
          <span>Visa</span>
          <span>Mastercard</span>
          <span>Amex</span>
          <span>PayPal</span>
          <span>Apple Pay</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
