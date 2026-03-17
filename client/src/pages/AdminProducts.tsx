import React, { useState, useEffect } from 'react';
import { Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import toast from 'react-hot-toast';
import useScrollTop from '../hooks/useScrollTop';
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../services/api';
import type { Product } from '../types';
import './AdminProducts.css';

const emptyForm = {
  name: '',
  description: '',
  price: '',
  originalPrice: '',
  category: 'Lips',
  images: '',
  countInStock: '',
  featured: false,
};

const categories = ['Lips', 'Eyes', 'Face', 'Skincare', 'Tools', 'Sets'];

const AdminProducts: React.FC = () => {
  useScrollTop();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchProducts = async () => {
    try {
      const data = await getProducts({ limit: 100 });
      setProducts(data.products);
    } catch {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        [name]: (e.target as HTMLInputElement).checked,
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleEdit = (product: Product) => {
    setEditingId(product._id);
    setFormData({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      originalPrice: product.originalPrice?.toString() || '',
      category: product.category,
      images: product.images.join(', '),
      countInStock: product.countInStock.toString(),
      featured: product.featured,
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData(emptyForm);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    const productData: Partial<Product> = {
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : undefined,
      category: formData.category,
      images: formData.images
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      countInStock: parseInt(formData.countInStock) || 0,
      featured: formData.featured,
    };

    try {
      if (editingId) {
        const updated = await updateProduct(editingId, productData);
        setProducts((prev) =>
          prev.map((p) => (p._id === editingId ? updated : p))
        );
        toast.success('Product updated successfully');
      } else {
        const created = await createProduct(productData);
        setProducts((prev) => [created, ...prev]);
        toast.success('Product created successfully');
      }
      handleCancel();
    } catch {
      toast.error(editingId ? 'Failed to update product' : 'Failed to create product');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success('Product deleted successfully');
    } catch {
      toast.error('Failed to delete product');
    }
  };

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="admin-products-page">
      <div className="page-header">
        <h1>Manage Products</h1>
        <p>{products.length} products</p>
      </div>

      <div className="container">
        {/* Add/Edit Form */}
        {!showForm && (
          <div className="admin-products-toolbar">
            <button
              className="btn btn-accent"
              onClick={() => setShowForm(true)}
            >
              <Plus size={16} />
              Add New Product
            </button>
          </div>
        )}

        {showForm && (
          <div className="admin-product-form-card">
            <div className="admin-product-form-header">
              <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
              <button className="admin-product-form-close" onClick={handleCancel}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="admin-product-form">
              <div className="admin-product-form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="ap-name">Product Name</label>
                  <input
                    id="ap-name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Enter product name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="ap-category">Category</label>
                  <select
                    id="ap-category"
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleChange}
                    required
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="ap-desc">Description</label>
                <textarea
                  id="ap-desc"
                  name="description"
                  className="form-textarea"
                  placeholder="Product description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="admin-product-form-grid admin-product-form-grid-3">
                <div className="form-group">
                  <label className="form-label" htmlFor="ap-price">Price ($)</label>
                  <input
                    id="ap-price"
                    name="price"
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-input"
                    placeholder="0.00"
                    value={formData.price}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="ap-original-price">
                    Original Price ($)
                  </label>
                  <input
                    id="ap-original-price"
                    name="originalPrice"
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-input"
                    placeholder="Leave empty if no discount"
                    value={formData.originalPrice}
                    onChange={handleChange}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="ap-stock">Stock</label>
                  <input
                    id="ap-stock"
                    name="countInStock"
                    type="number"
                    min="0"
                    className="form-input"
                    placeholder="0"
                    value={formData.countInStock}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="ap-images">
                  Image URLs (comma-separated)
                </label>
                <input
                  id="ap-images"
                  name="images"
                  type="text"
                  className="form-input"
                  placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                  value={formData.images}
                  onChange={handleChange}
                />
              </div>
              <div className="admin-product-form-checkbox">
                <label className="admin-checkbox-label">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                  />
                  <span className="admin-checkbox-custom" />
                  Featured Product
                </label>
              </div>
              <div className="admin-product-form-actions">
                <button
                  type="submit"
                  className="btn btn-accent"
                  disabled={submitting}
                >
                  <Save size={16} />
                  {submitting
                    ? 'Saving...'
                    : editingId
                    ? 'Update Product'
                    : 'Create Product'}
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products Table */}
        <div className="admin-products-table-container">
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id}>
                    <td>
                      <div className="admin-product-thumb">
                        <img
                          src={
                            product.images[0] ||
                            'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&q=80'
                          }
                          alt={product.name}
                        />
                      </div>
                    </td>
                    <td>
                      <span className="admin-product-name">{product.name}</span>
                    </td>
                    <td>{product.category}</td>
                    <td>
                      <span className="admin-product-price">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice && product.originalPrice > product.price && (
                        <span className="admin-product-original-price">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </td>
                    <td>
                      <span
                        className={`admin-stock-badge${
                          product.countInStock === 0 ? ' out' : product.countInStock < 10 ? ' low' : ''
                        }`}
                      >
                        {product.countInStock}
                      </span>
                    </td>
                    <td>
                      {product.featured ? (
                        <span className="badge badge-featured">Yes</span>
                      ) : (
                        <span style={{ color: 'var(--color-text-lighter)', fontSize: '0.85rem' }}>
                          No
                        </span>
                      )}
                    </td>
                    <td>
                      <div className="admin-product-actions">
                        <button
                          className="admin-action-btn admin-edit-btn"
                          onClick={() => handleEdit(product)}
                          aria-label="Edit product"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          className="admin-action-btn admin-delete-btn"
                          onClick={() => handleDelete(product._id)}
                          aria-label="Delete product"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProducts;
