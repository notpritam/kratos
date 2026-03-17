import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Pencil, Trash2, X } from 'lucide-react';
import type { Product } from '../types';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../services/api';
import toast from 'react-hot-toast';
import useScrollTop from '../hooks/useScrollTop';
import './AdminProducts.css';

interface ProductFormData {
  name: string;
  description: string;
  price: string;
  originalPrice: string;
  category: string;
  images: string;
  countInStock: string;
  featured: boolean;
}

const emptyForm: ProductFormData = {
  name: '',
  description: '',
  price: '',
  originalPrice: '',
  category: 'Lips',
  images: '',
  countInStock: '',
  featured: false,
};

const CATEGORIES = ['Lips', 'Eyes', 'Face', 'Skincare', 'Tools', 'Sets'];

const AdminProducts: React.FC = () => {
  useScrollTop();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<ProductFormData>(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchProducts = useCallback(async () => {
    try {
      const data = await getProducts({ limit: 200 });
      setProducts(data.products);
    } catch {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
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

  const handleAdd = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setShowForm(true);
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
        .map((url) => url.trim())
        .filter(Boolean),
      countInStock: parseInt(formData.countInStock, 10),
      featured: formData.featured,
    };

    try {
      if (editingId) {
        await updateProduct(editingId, productData);
        toast.success('Product updated successfully');
      } else {
        await createProduct(productData);
        toast.success('Product created successfully');
      }
      handleCancel();
      await fetchProducts();
    } catch {
      toast.error(editingId ? 'Failed to update product' : 'Failed to create product');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete "${name}"?`)) return;

    try {
      await deleteProduct(id);
      toast.success('Product deleted successfully');
      await fetchProducts();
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
        <div className="container">
          <h1>Manage Products</h1>
        </div>
      </div>

      <div className="container section">
        <div className="admin-products-top">
          <Link to="/admin" className="back-link">
            <ArrowLeft size={18} />
            Back to Dashboard
          </Link>
          <button className="btn btn-accent" onClick={handleAdd}>
            <Plus size={18} />
            Add New Product
          </button>
        </div>

        {/* Product Form */}
        {showForm && (
          <div className="admin-product-form-card">
            <div className="admin-form-header">
              <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
              <button className="admin-form-close" onClick={handleCancel}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="admin-product-form">
              <div className="admin-form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Product Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter product name"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="category">Category</label>
                  <select
                    id="category"
                    name="category"
                    className="form-select"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="price">Price ($)</label>
                  <input
                    id="price"
                    name="price"
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-input"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    placeholder="29.99"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="originalPrice">Original Price ($)</label>
                  <input
                    id="originalPrice"
                    name="originalPrice"
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-input"
                    value={formData.originalPrice}
                    onChange={handleInputChange}
                    placeholder="Optional"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="countInStock">Stock</label>
                  <input
                    id="countInStock"
                    name="countInStock"
                    type="number"
                    min="0"
                    className="form-input"
                    value={formData.countInStock}
                    onChange={handleInputChange}
                    required
                    placeholder="0"
                  />
                </div>

                <div className="form-group admin-form-featured">
                  <label className="form-label">Featured</label>
                  <label className="admin-checkbox-label">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={formData.featured}
                      onChange={handleInputChange}
                    />
                    <span>Mark as featured product</span>
                  </label>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="images">Image URLs (comma-separated)</label>
                <input
                  id="images"
                  name="images"
                  type="text"
                  className="form-input"
                  value={formData.images}
                  onChange={handleInputChange}
                  placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  className="form-textarea"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter product description"
                />
              </div>

              <div className="admin-form-actions">
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting
                    ? 'Saving...'
                    : editingId
                    ? 'Update Product'
                    : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Products Table */}
        {products.length === 0 ? (
          <div className="empty-state">
            <h2>No products yet</h2>
            <p>Add your first product to get started.</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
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
                    <td className="admin-table-price">
                      ${product.price.toFixed(2)}
                    </td>
                    <td>
                      <span
                        className={
                          product.countInStock === 0
                            ? 'admin-stock-out'
                            : product.countInStock < 10
                            ? 'admin-stock-low'
                            : 'admin-stock-ok'
                        }
                      >
                        {product.countInStock}
                      </span>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <button
                          className="admin-action-btn admin-action-edit"
                          onClick={() => handleEdit(product)}
                          aria-label="Edit product"
                        >
                          <Pencil size={16} />
                        </button>
                        <button
                          className="admin-action-btn admin-action-delete"
                          onClick={() => handleDelete(product._id, product.name)}
                          aria-label="Delete product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminProducts;
