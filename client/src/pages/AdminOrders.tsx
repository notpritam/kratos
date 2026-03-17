import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import toast from 'react-hot-toast';
import { getAllOrders, updateOrderStatus } from '../services/api';
import type { Order } from '../types';
import './AdminOrders.css';

const STATUS_OPTIONS = ['Processing', 'Shipped', 'Delivered'];

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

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

  const handleStatusChange = async (id: string, status: string) => {
    try {
      const updated = await updateOrderStatus(id, status);
      setOrders(prev => prev.map(o => (o._id === id ? { ...o, status: updated.status } : o)));
      toast.success(`Order updated to ${status}`);
    } catch {
      toast.error('Failed to update status');
    }
  };

  if (loading) {
    return <div className="loader"><div className="spinner" /></div>;
  }

  return (
    <div className="admin-orders-page">
      <div className="container">
        <div className="admin-orders-header">
          <Link to="/admin" className="back-link"><ArrowLeft size={16} /> Back to Dashboard</Link>
          <h1>Manage Orders</h1>
          <p>{orders.length} total orders</p>
        </div>

        <div className="orders-table-wrap">
          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tbody key={order._id}>
                  <tr className={expandedId === order._id ? 'expanded' : ''}>
                    <td className="order-id">#{order._id.slice(-8)}</td>
                    <td>{(order as any).user?.name || 'Customer'}</td>
                    <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td>{order.items.length} item{order.items.length !== 1 ? 's' : ''}</td>
                    <td className="order-total">${order.totalPrice.toFixed(2)}</td>
                    <td>
                      <select
                        className={`status-select status-${order.status.toLowerCase()}`}
                        value={order.status}
                        onChange={e => handleStatusChange(order._id, e.target.value)}
                      >
                        {STATUS_OPTIONS.map(s => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        className="expand-btn"
                        onClick={() => setExpandedId(expandedId === order._id ? null : order._id)}
                      >
                        {expandedId === order._id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </td>
                  </tr>
                  {expandedId === order._id && (
                    <tr className="detail-row">
                      <td colSpan={7}>
                        <div className="order-detail-expand">
                          <div className="detail-section">
                            <h4>Items</h4>
                            <div className="detail-items">
                              {order.items.map((item, i) => (
                                <div key={i} className="detail-item">
                                  {item.image && <img src={item.image} alt={item.name} />}
                                  <div>
                                    <span className="item-name">{item.name}</span>
                                    <span className="item-qty">Qty: {item.quantity} x ${item.price.toFixed(2)}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="detail-section">
                            <h4>Shipping</h4>
                            <p>
                              {order.shippingAddress.address}<br />
                              {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br />
                              {order.shippingAddress.country}
                            </p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              ))}
            </tbody>
          </table>

          {orders.length === 0 && (
            <div className="empty-state">
              <p>No orders yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
