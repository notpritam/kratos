import axios from 'axios';
import type {
  User,
  Product,
  Order,
  Review,
  DashboardStats,
  ProductsResponse,
  ProductsParams,
  ShippingAddress,
} from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('velora_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('velora_token');
      localStorage.removeItem('velora_user');
    }
    return Promise.reject(error);
  }
);

// Auth
export const login = async (email: string, password: string): Promise<{ user: User; token: string }> => {
  const { data } = await api.post('/auth/login', { email, password });
  return data;
};

export const register = async (name: string, email: string, password: string): Promise<{ user: User; token: string }> => {
  const { data } = await api.post('/auth/register', { name, email, password });
  return data;
};

export const getProfile = async (): Promise<User> => {
  const { data } = await api.get('/auth/profile');
  return data;
};

export const updateProfile = async (userData: Partial<User> & { password?: string }): Promise<User> => {
  const { data } = await api.put('/auth/profile', userData);
  return data;
};

// Products
export const getProducts = async (params?: ProductsParams): Promise<ProductsResponse> => {
  const { data } = await api.get('/products', { params });
  return data;
};

export const getProductById = async (id: string): Promise<Product> => {
  const { data } = await api.get(`/products/${id}`);
  return data;
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
  const { data } = await api.get('/products/featured');
  return data;
};

export const getCategories = async (): Promise<string[]> => {
  const { data } = await api.get('/products/categories');
  return data;
};

// Orders
export const createOrder = async (orderData: {
  items: { product: string; quantity: number }[];
  shippingAddress: ShippingAddress;
}): Promise<Order> => {
  const { data } = await api.post('/orders', orderData);
  return data;
};

export const getMyOrders = async (): Promise<Order[]> => {
  const { data } = await api.get('/orders/mine');
  return data;
};

export const getOrderById = async (id: string): Promise<Order> => {
  const { data } = await api.get(`/orders/${id}`);
  return data;
};

// Reviews
export const createReview = async (reviewData: {
  productId: string;
  rating: number;
  comment: string;
}): Promise<Review> => {
  const { data } = await api.post(`/products/${reviewData.productId}/reviews`, {
    rating: reviewData.rating,
    comment: reviewData.comment,
  });
  return data;
};

export const getProductReviews = async (productId: string): Promise<Review[]> => {
  const { data } = await api.get(`/products/${productId}/reviews`);
  return data;
};

// Wishlist
export const getWishlist = async (): Promise<Product[]> => {
  const { data } = await api.get('/wishlist');
  return data;
};

export const addToWishlist = async (productId: string): Promise<{ message: string }> => {
  const { data } = await api.post(`/wishlist/${productId}`);
  return data;
};

export const removeFromWishlist = async (productId: string): Promise<{ message: string }> => {
  const { data } = await api.delete(`/wishlist/${productId}`);
  return data;
};

// Admin
export const getDashboardStats = async (): Promise<DashboardStats> => {
  const { data } = await api.get('/admin/dashboard');
  return data;
};

export const getAllOrders = async (): Promise<Order[]> => {
  const { data } = await api.get('/admin/orders');
  return data;
};

export const updateOrderStatus = async (id: string, status: string): Promise<Order> => {
  const { data } = await api.put(`/admin/orders/${id}`, { status });
  return data;
};

export const createProduct = async (productData: Partial<Product>): Promise<Product> => {
  const { data } = await api.post('/admin/products', productData);
  return data;
};

export const updateProduct = async (id: string, productData: Partial<Product>): Promise<Product> => {
  const { data } = await api.put(`/admin/products/${id}`, productData);
  return data;
};

export const deleteProduct = async (id: string): Promise<{ message: string }> => {
  const { data } = await api.delete(`/admin/products/${id}`);
  return data;
};

export default api;
