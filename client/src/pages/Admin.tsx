import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Package,
  ShoppingBag,
  DollarSign,
  Users,
  ArrowRight,
  Eye,
} from 'lucide-react';
import useScrollTop from '../hooks/useScrollTop';
import { getDashboardStats } from '../services/api';
import type { DashboardStats } from '../types';
import './Admin.css';

const getStatusClass = (status: string): string => {
  switch (status.toLowerCase()) {
    case 'processing':
      return 'badge-pending';
    case 'shipped':
      return 'admin-badge-shipped';
    case 'delivered':
      return 'badge-success';
    default:
      return 'badge-pending';
  }
};

const Admin: React.FC = () => {
  useScrollTop();

  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getDashboardStats();
        setStats(data);
      } catch {
        setStats(null);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>Manage your store</p>
      </div>

      <div className="container">
        {/* Stats Cards */}
        <div className="admin-stats-grid">
          <div className="admin-stat-card admin-stat-products">
            <div className="admin-stat-icon">
              <Package size={24} />
            </div>
            <div className="admin-stat-info">
              <span className="admin-stat-label">Total Products</span>
              <span className="admin-stat-value">
                {stats?.totalProducts ?? 0}
              </span>
            </div>
          </div>

          <div className="admin-stat-card admin-stat-orders">
            <div className="admin-stat-icon">
              <ShoppingBag size={24} />
            </div>
            <div className="admin-stat-info">
              <span className="admin-stat-label">Total Orders</span>
              <span className="admin-stat-value">
                {stats?.totalOrders ?? 0}
              </span>
            </div>
          </div>

          <div className="admin-stat-card admin-stat-revenue">
            <div className="admin-stat-icon">
              <DollarSign size={24} />
            </div>
            <div className="admin-stat-info">
              <span className="admin-stat-label">Total Revenue</span>
              <span className="admin-stat-value">
                ${(stats?.totalRevenue ?? 0).toLocaleString('en-US', {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </span>
            </div>
          </div>

          <div className="admin-stat-card admin-stat-users">
            <div className="admin-stat-icon">
              <Users size={24} />
            </div>
            <div className="admin-stat-info">
              <span className="admin-stat-label">Total Users</span>
              <span className="admin-stat-value">
                {stats?.totalUsers ?? 0}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="admin-quick-actions">
          <Link to="/admin/products" className="btn btn-primary">
            <Package size={16} />
            Manage Products
          </Link>
          <Link to="/admin/orders" className="btn btn-outline">
            <ShoppingBag size={16} />
            Manage Orders
          </Link>
        </div>

        {/* Recent Orders */}
        {stats && stats.recentOrders && stats.recentOrders.length > 0 && (
          <div className="admin-recent-orders">
            <div className="admin-section-header">
              <h2 className="admin-section-title">Recent Orders</h2>
              <Link to="/admin/orders" className="admin-view-all">
                View All <ArrowRight size={14} />
              </Link>
            </div>
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td>
                        <span className="admin-order-id">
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
                      <td className="admin-order-total">
                        ${order.totalPrice.toFixed(2)}
                      </td>
                      <td>
                        <span className={`badge ${getStatusClass(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <Link
                          to={`/order/${order._id}`}
                          className="admin-action-link"
                        >
                          <Eye size={14} />
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
