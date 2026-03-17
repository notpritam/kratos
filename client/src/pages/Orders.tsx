import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Package, ArrowRight, Eye } from 'lucide-react';
import useScrollTop from '../hooks/useScrollTop';
import { getMyOrders } from '../services/api';
import type { Order } from '../types';
import './Orders.css';

const getStatusClass = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'processing':
      return 'badge-pending';
    case 'shipped':
      return 'orders-badge-shipped';
    case 'delivered':
      return 'badge-success';
    default:
      return 'badge-pending';
  }
};

const Orders: React.FC = () => {
  useScrollTop();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getMyOrders();
        setOrders(data);
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="orders-page">
      <div className="page-header">
        <h1>My Orders</h1>
        {!loading && orders.length > 0 && (
          <p>{orders.length} {orders.length === 1 ? 'order' : 'orders'}</p>
        )}
      </div>
      <div className="container">
        {loading ? (
          <div className="loader">
            <div className="spinner" />
          </div>
        ) : orders.length === 0 ? (
          <div className="empty-state">
            <div className="orders-empty-icon">
              <Package size={64} strokeWidth={1} />
            </div>
            <h2>No Orders Yet</h2>
            <p>You have not placed any orders yet. Start shopping to see your orders here.</p>
            <Link to="/shop" className="btn btn-primary">
              Start Shopping
              <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order._id} className="order-card">
                <div className="order-card-header">
                  <div className="order-card-header-left">
                    <div className="order-card-id">
                      <span className="order-card-id-label">Order</span>
                      <span className="order-card-id-value">
                        #{order._id.slice(-8).toUpperCase()}
                      </span>
                    </div>
                    <span className="order-card-date">
                      {new Date(order.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="order-card-header-right">
                    <span className={`badge ${getStatusClass(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="order-card-body">
                  <div className="order-card-items-preview">
                    {order.items.slice(0, 3).map((item, index) => (
                      <div key={index} className="order-card-item-thumb">
                        <img
                          src={
                            item.image ||
                            'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&q=80'
                          }
                          alt={item.name}
                        />
                      </div>
                    ))}
                    {order.items.length > 3 && (
                      <div className="order-card-items-more">
                        +{order.items.length - 3}
                      </div>
                    )}
                  </div>
                  <div className="order-card-summary">
                    <div className="order-card-total">
                      <span className="order-card-total-label">Total</span>
                      <span className="order-card-total-value">
                        ${order.totalPrice.toFixed(2)}
                      </span>
                    </div>
                    <Link
                      to={`/order/${order._id}`}
                      className="btn btn-outline btn-sm order-card-view-btn"
                    >
                      <Eye size={14} />
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;
