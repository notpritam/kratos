import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import useScrollTop from '../hooks/useScrollTop';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart: React.FC = () => {
  useScrollTop();

  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  const shipping = cartTotal >= 75 ? 0 : 9.99;
  const total = cartTotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page">
        <div className="page-header">
          <h1>Shopping Cart</h1>
        </div>
        <div className="container">
          <div className="empty-state">
            <div className="cart-empty-icon">
              <ShoppingBag size={64} strokeWidth={1} />
            </div>
            <h2>Your cart is empty</h2>
            <p>
              Looks like you have not added anything to your cart yet. Explore our
              collection to find something you love.
            </p>
            <Link to="/shop" className="btn btn-primary">
              Continue Shopping
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-header">
        <h1>Shopping Cart</h1>
        <p>
          {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>
      <div className="container">
        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.product._id} className="cart-item">
                <div className="cart-item-product">
                  <Link
                    to={`/product/${item.product._id}`}
                    className="cart-item-image"
                  >
                    <img
                      src={
                        item.product.images[0] ||
                        'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&q=80'
                      }
                      alt={item.product.name}
                    />
                  </Link>
                  <div className="cart-item-details">
                    <Link
                      to={`/product/${item.product._id}`}
                      className="cart-item-name"
                    >
                      {item.product.name}
                    </Link>
                    <span className="cart-item-category">{item.product.category}</span>
                    <span className="cart-item-unit-price">
                      ${item.product.price.toFixed(2)}
                    </span>
                  </div>
                </div>
                <div className="cart-item-controls">
                  <div className="cart-item-quantity">
                    <div className="cart-qty-controls">
                      <button
                        className="cart-qty-btn"
                        onClick={() =>
                          updateQuantity(item.product._id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="cart-qty-value">{item.quantity}</span>
                      <button
                        className="cart-qty-btn"
                        onClick={() =>
                          updateQuantity(item.product._id, item.quantity + 1)
                        }
                        disabled={item.quantity >= item.product.countInStock}
                        aria-label="Increase quantity"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-total">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                  <button
                    className="cart-item-remove"
                    onClick={() => removeFromCart(item.product._id)}
                    aria-label="Remove item"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="cart-summary">
            <div className="cart-summary-card">
              <h3 className="cart-summary-title">Order Summary</h3>
              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="cart-summary-row">
                <span>Shipping</span>
                <span className={shipping === 0 ? 'cart-summary-free' : ''}>
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              {shipping > 0 && (
                <div className="cart-summary-shipping-note">
                  Free shipping on orders over $75. You are $
                  {(75 - cartTotal).toFixed(2)} away!
                </div>
              )}
              <div className="cart-summary-divider" />
              <div className="cart-summary-row cart-summary-total">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <Link
                to="/checkout"
                className="btn btn-accent btn-lg cart-checkout-btn"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </Link>
              <Link to="/shop" className="cart-continue-shopping">
                or Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
