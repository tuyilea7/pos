// Type definitions for the Bar Management System

export type UserRole = 'admin' | 'storekeeper' | 'waiter';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone: string;
  status: 'active' | 'inactive';
}

export interface Product {
  id: string;
  name: string;
  category: string;
  stockQuantity: number;
  price: number;
  status: 'available' | 'out-of-stock';
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  waiterId: string;
  waiterName: string;
  items: OrderItem[];
  totalAmount: number;
  status: 'pending' | 'approved' | 'delivered';
  createdAt: string;
  approvedAt?: string;
}

export interface StockHistory {
  id: string;
  productId: string;
  productName: string;
  action: 'add' | 'reduce';
  quantity: number;
  previousQuantity: number;
  newQuantity: number;
  date: string;
  userId: string;
  userName: string;
}

export interface SalesReport {
  date: string;
  orderNumber: string;
  amount: number;
}
