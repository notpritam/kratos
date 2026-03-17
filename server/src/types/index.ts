import { Document, Types } from 'mongoose';
import { Request } from 'express';

// ─── User ───────────────────────────────────────────────────────────────────

export interface IUser extends Document {
  _id: Types.ObjectId;
  name: string;
  email: string;
  password: string;
  isAdmin: boolean;
  wishlist: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
  matchPassword(enteredPassword: string): Promise<boolean>;
}

// ─── Product ────────────────────────────────────────────────────────────────

export type ProductCategory =
  | 'Lips'
  | 'Eyes'
  | 'Face'
  | 'Skincare'
  | 'Tools'
  | 'Sets';

export interface IProduct extends Document {
  _id: Types.ObjectId;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: ProductCategory;
  images: string[];
  rating: number;
  numReviews: number;
  countInStock: number;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Order ──────────────────────────────────────────────────────────────────

export interface IOrderItem {
  product: Types.ObjectId;
  name: string;
  image: string;
  price: number;
  quantity: number;
}

export interface IShippingAddress {
  address: string;
  city: string;
  postalCode: string;
  country: string;
}

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered';

export interface IOrder extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  items: IOrderItem[];
  shippingAddress: IShippingAddress;
  totalPrice: number;
  status: OrderStatus;
  isPaid: boolean;
  paidAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Review ─────────────────────────────────────────────────────────────────

export interface IReview extends Document {
  _id: Types.ObjectId;
  user: Types.ObjectId;
  product: Types.ObjectId;
  name: string;
  rating: number;
  comment: string;
  createdAt: Date;
  updatedAt: Date;
}

// ─── Express Extensions ─────────────────────────────────────────────────────

export interface AuthRequest extends Request {
  user?: IUser;
}
