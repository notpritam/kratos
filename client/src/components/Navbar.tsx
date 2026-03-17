import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
  LogOut,
  Package,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import PromoBar from './PromoBar';
import './Navbar.css';

const categories = ['Lips', 'Eyes', 'Face', 'Skincare', 'Tools', 'Sets'];

const Navbar: React.FC = () => {
  const { user, logout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const userDropdownRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(e.target as Node)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchOpen(false);
    }
  };

  const handleLogout = () => {
    logout();
    setUserDropdownOpen(false);
    setMobileOpen(false);
  };

  const closeMobile = () => setMobileOpen(false);

  return (
    <div className="navbar-wrapper">
      <PromoBar />
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            VELORA
          </Link>

          {/* Center Nav Links */}
          <div className="navbar-links">
            <Link to="/" className="navbar-link">
              Home
            </Link>
            <div className="shop-dropdown-wrapper">
              <Link to="/shop" className="navbar-link shop-dropdown-trigger">
                Shop
                <ChevronDown size={14} />
              </Link>
              <div className="shop-dropdown">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/shop/${cat}`}
                    className="shop-dropdown-item"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Right Icons */}
          <div className="navbar-icons">
            <button
              className="navbar-icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
            >
              <Search size={20} />
            </button>

            <Link to="/wishlist" className="navbar-icon-btn" aria-label="Wishlist">
              <Heart size={20} />
            </Link>

            <Link to="/cart" className="navbar-icon-btn" aria-label="Cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="navbar-icon-badge">{cartCount > 99 ? '99+' : cartCount}</span>
              )}
            </Link>

            <div className="user-dropdown-wrapper" ref={userDropdownRef}>
              <button
                className="navbar-icon-btn"
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                aria-label="Account"
              >
                <User size={20} />
              </button>
              <div className={`user-dropdown${userDropdownOpen ? ' open' : ''}`}>
                {user ? (
                  <>
                    <div className="user-dropdown-header">
                      <div className="user-dropdown-name">{user.name}</div>
                      <div className="user-dropdown-email">{user.email}</div>
                    </div>
                    <Link
                      to="/orders"
                      className="user-dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <Package size={16} />
                      My Orders
                    </Link>
                    <Link
                      to="/wishlist"
                      className="user-dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <Heart size={16} />
                      Wishlist
                    </Link>
                    <div className="user-dropdown-divider" />
                    <button className="user-dropdown-item logout" onClick={handleLogout}>
                      <LogOut size={16} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="user-dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <User size={16} />
                      Login
                    </Link>
                    <Link
                      to="/register"
                      className="user-dropdown-item"
                      onClick={() => setUserDropdownOpen(false)}
                    >
                      <User size={16} />
                      Register
                    </Link>
                  </>
                )}
              </div>
            </div>

            {/* Hamburger */}
            <button
              className="navbar-hamburger"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="search-overlay" onClick={() => setSearchOpen(false)}>
          <form
            className="search-container"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSearchSubmit}
          >
            <Search size={20} style={{ color: 'var(--color-text-light)', marginLeft: 8 }} />
            <input
              ref={searchInputRef}
              type="text"
              placeholder="Search for products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="button"
              className="search-close-btn"
              onClick={() => setSearchOpen(false)}
              aria-label="Close search"
            >
              <X size={20} />
            </button>
          </form>
        </div>
      )}

      {/* Mobile Sidebar */}
      {mobileOpen && (
        <>
          <div className="mobile-sidebar-overlay" onClick={closeMobile} />
          <div className="mobile-sidebar">
            <div className="mobile-sidebar-header">
              <span className="mobile-sidebar-logo">VELORA</span>
              <button
                className="mobile-sidebar-close"
                onClick={closeMobile}
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
            <div className="mobile-sidebar-nav">
              <Link to="/" className="mobile-nav-link" onClick={closeMobile}>
                Home
              </Link>
              <Link to="/shop" className="mobile-nav-link" onClick={closeMobile}>
                Shop All
              </Link>
              <div className="mobile-nav-section-label">Categories</div>
              {categories.map((cat) => (
                <Link
                  key={cat}
                  to={`/shop/${cat}`}
                  className="mobile-nav-category"
                  onClick={closeMobile}
                >
                  {cat}
                </Link>
              ))}
              <div className="mobile-nav-divider" />
              {user ? (
                <>
                  <div className="mobile-nav-section-label">Account</div>
                  <Link to="/orders" className="mobile-nav-link" onClick={closeMobile}>
                    My Orders
                  </Link>
                  <Link to="/wishlist" className="mobile-nav-link" onClick={closeMobile}>
                    Wishlist
                  </Link>
                  <button
                    className="mobile-nav-link"
                    onClick={handleLogout}
                    style={{ width: '100%', textAlign: 'left', color: 'var(--color-error)' }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="mobile-nav-link" onClick={closeMobile}>
                    Login
                  </Link>
                  <Link to="/register" className="mobile-nav-link" onClick={closeMobile}>
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Navbar;
