import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';
import toast from 'react-hot-toast';
import useScrollTop from '../hooks/useScrollTop';
import { getOrderById } from '../services/api';
import type { Order } from '../types';
import './OrderDetail.css';

const getStatusClass = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'processing':
      return 'badge-pending';
    case 'shipped':
      return 'order-detail-badge-shipped';
    case 'delivered':
      return 'badge-success';
    default:
      return 'badge-pending';
  }
};

const OrderDetail: React.FC = () => {
  useScrollTop();

  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      if (!id) return;
      try {
        const data = await getOrderById(id);
        setOrder(data);
      } catch {
        toast.error('Failed to load order details');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="empty-state">
        <h2>Order Not Found</h2>
        <p>The order you are looking for does not exist.</p>
        <Link to="/orders" className="btn btn-primary">
          View All Orders
        </Link>
      </div>
    );
  }

  const subtotal = order.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = order.totalPrice - subtotal;

  return (
    <div className="order-detail-page">
      <div className="page-header">
        <h1>Order #{order._id.slice(-8).toUpperCase()}</h1>
        <p>
          Placed on{' '}
          {new Date(order.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      <div className="container">
        <Link to="/orders" className="order-detail-back">
          <ArrowLeft size={16} />
          Back to Orders
        </Link>

        <div className="order-detail-layout">
          <div className="order-detail-main">
            {/* Status */}
            <div className="order-detail-status-card">
              <div className="order-detail-status-row">
                <span className="order-detail-status-label">Order Status</span>
                <span className={`badge ${getStatusClass(order.status)}`}>
                  {order.status}
                </span>
              </div>
              <div className="order-detail-status-row">
                <span className="order-detail-status-label">Payment Status</span>
                <span className={`badge ${order.isPaid ? 'badge-success' : 'badge-pending'}`}>
                  {order.isPaid ? 'Paid' : 'Pending'}
                </span>
              </div>
            </div>

            {/* Items Table */}
            <div className="order-detail-items-card">
              <h3 className="order-detail-card-title">Order Items</h3>
              <div className="table-container">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Quantity</th>
                      <th>Price</th>
                      <th>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {order.items.map((item, index) => (
                      <tr key={index}>
                        <td>
                          <div className="order-detail-item-info">
                            <div className="order-detail-item-image">
                              <img
                                src={
                                  item.image ||
                                  'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&q=80'
                                }
                                alt={item.name}
                              />
                            </div>
                            <span className="order-detail-item-name">{item.name}</span>
                          </div>
                        </td>
                        <td>{item.quantity}</td>
                        <td>${item.price.toFixed(2)}</td>
                        <td className="order-detail-item-line-total">
                          ${(item.price * item.quantity).toFixed(2)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="order-detail-sidebar">
            {/* Shipping Address */}
            <div className="order-detail-address-card">
              <h3 className="order-detail-card-title">
                <MapPin size={18} />
                Shipping Address
              </h3>
              <div className="order-detail-address">
                <p>{order.shippingAddress.address}</p>
                <p>
                  {order.shippingAddress.city}, {order.shippingAddress.postalCode}
                </p>
                <p>{order.shippingAddress.country}</p>
              </div>
            </div>

            {/* Order Total */}
            <div className="order-detail-total-card">
              <h3 className="order-detail-card-title">Order Summary</h3>
              <div className="order-detail-total-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="order-detail-total-row">
                <span>Shipping</span>
                <span>{shipping <= 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="order-detail-total-divider" />
              <div className="order-detail-total-row order-detail-grand-total">
                <span>Total</span>
                <span>${order.totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
