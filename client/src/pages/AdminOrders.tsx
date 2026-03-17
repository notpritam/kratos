import React, { useState, useEffect } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import toast from 'react-hot-toast';
import useScrollTop from '../hooks/useScrollTop';
import { getAllOrders, updateOrderStatus } from '../services/api';
import type { Order } from '../types';
import './AdminOrders.css';

const statusOptions = ['Processing', 'Shipped', 'Delivered'];

const getStatusClass = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'processing':
      return 'badge-pending';
    case 'shipped':
      return 'admin-orders-badge-shipped';
    case 'delivered':
      return 'badge-success';
    default:
      return 'badge-pending';
  }
};

const AdminOrders: React.FC = () => {
  useScrollTop();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const data = await getAllOrders();
        setOrders(data);
      } catch {
        toast.error('Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId: string, newStatus: string) => {
    try {
      const updated = await updateOrderStatus(orderId, newStatus);
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? updated : o))
      );
      toast.success(`Order status updated to ${newStatus}`);
    } catch {
      toast.error('Failed to update order status');
    }
  };

  const toggleExpand = (orderId: string) => {
    setExpandedOrder((prev) => (prev === orderId ? null : orderId));
  };

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="admin-orders-page">
      <div className="page-header">
        <h1>Manage Orders</h1>
        <p>{orders.length} orders</p>
      </div>

      <div className="container">
        <div className="admin-orders-list">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <React.Fragment key={order._id}>
                    <tr
                      className={`admin-orders-row${
                        expandedOrder === order._id ? ' expanded' : ''
                      }`}
                    >
                      <td>
                        <span className="admin-orders-id">
                          #{order._id.slice(-8).toUpperCase()}
                        </span>
                      </td>
                      <td>
                        {new Date(order.createdAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </td>
                      <td>{order.items.length} items</td>
                      <td className="admin-orders-total">
                        ${order.totalPrice.toFixed(2)}
                      </td>
                      <td>
                        <select
                          className="admin-orders-status-select"
                          value={order.status}
                          onChange={(e) =>
                            handleStatusChange(order._id, e.target.value)
                          }
                        >
                          {statusOptions.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td>
                        <button
                          className="admin-orders-expand-btn"
                          onClick={() => toggleExpand(order._id)}
                          aria-label={
                            expandedOrder === order._id
                              ? 'Collapse details'
                              : 'Expand details'
                          }
                        >
                          {expandedOrder === order._id ? (
                            <ChevronUp size={18} />
                          ) : (
                            <ChevronDown size={18} />
                          )}
                        </button>
                      </td>
                    </tr>
                    {expandedOrder === order._id && (
                      <tr className="admin-orders-detail-row">
                        <td colSpan={6}>
                          <div className="admin-orders-detail-content">
                            <div className="admin-orders-detail-grid">
                              <div className="admin-orders-detail-section">
                                <h4>Order Items</h4>
                                <div className="admin-orders-detail-items">
                                  {order.items.map((item, index) => (
                                    <div
                                      key={index}
                                      className="admin-orders-detail-item"
                                    >
                                      <div className="admin-orders-detail-item-image">
                                        <img
                                          src={
                                            item.image ||
                                            'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&q=80'
                                          }
                                          alt={item.name}
                                        />
                                      </div>
                                      <div className="admin-orders-detail-item-info">
                                        <span className="admin-orders-detail-item-name">
                                          {item.name}
                                        </span>
                                        <span className="admin-orders-detail-item-meta">
                                          Qty: {item.quantity} x $
                                          {item.price.toFixed(2)}
                                        </span>
                                      </div>
                                      <span className="admin-orders-detail-item-total">
                                        ${(item.price * item.quantity).toFixed(2)}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="admin-orders-detail-section">
                                <h4>Shipping Address</h4>
                                <p>{order.shippingAddress.address}</p>
                                <p>
                                  {order.shippingAddress.city},{' '}
                                  {order.shippingAddress.postalCode}
                                </p>
                                <p>{order.shippingAddress.country}</p>
                              </div>
                              <div className="admin-orders-detail-section">
                                <h4>Payment</h4>
                                <div className="admin-orders-detail-payment">
                                  <span>Status:</span>
                                  <span
                                    className={`badge ${
                                      order.isPaid
                                        ? 'badge-success'
                                        : 'badge-pending'
                                    }`}
                                  >
                                    {order.isPaid ? 'Paid' : 'Pending'}
                                  </span>
                                </div>
                                <div className="admin-orders-detail-payment">
                                  <span>Total:</span>
                                  <span className="admin-orders-detail-payment-total">
                                    ${order.totalPrice.toFixed(2)}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>

          {orders.length === 0 && (
            <div className="empty-state">
              <h2>No Orders</h2>
              <p>There are no orders to manage yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminOrders;
