// Mock data for the Bar Management System
import { User, Product, Order, StockHistory } from './types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Admin Boss',
    email: 'admin@demo.com',
    password: '123456',
    role: 'admin',
    phone: '+250788123456',
    status: 'active',
  },
  {
    id: '2',
    name: 'John Store Keeper',
    email: 'store@demo.com',
    password: '123456',
    role: 'storekeeper',
    phone: '+250788234567',
    status: 'active',
  },
  {
    id: '3',
    name: 'Mary Waiter',
    email: 'waiter@demo.com',
    password: '123456',
    role: 'waiter',
    phone: '+250788345678',
    status: 'active',
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Primus',
    category: 'Beer',
    stockQuantity: 50,
    price: 1500,
    status: 'available',
  },
  {
    id: 'p2',
    name: 'Mutzig',
    category: 'Beer',
    stockQuantity: 35,
    price: 1500,
    status: 'available',
  },
  {
    id: 'p3',
    name: 'Skol',
    category: 'Beer',
    stockQuantity: 8,
    price: 1200,
    status: 'available',
  },
  {
    id: 'p4',
    name: 'Fanta',
    category: 'Soft Drink',
    stockQuantity: 45,
    price: 800,
    status: 'available',
  },
  {
    id: 'p5',
    name: 'Coca Cola',
    category: 'Soft Drink',
    stockQuantity: 60,
    price: 1000,
    status: 'available',
  },
  {
    id: 'p6',
    name: 'Heineken',
    category: 'Beer',
    stockQuantity: 5,
    price: 2500,
    status: 'available',
  },
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'o1',
    orderNumber: 'ORD-001',
    waiterId: '3',
    waiterName: 'Mary Waiter',
    items: [
      {
        productId: 'p1',
        productName: 'Primus',
        quantity: 2,
        unitPrice: 1500,
        total: 3000,
      },
      {
        productId: 'p4',
        productName: 'Fanta',
        quantity: 1,
        unitPrice: 800,
        total: 800,
      },
    ],
    totalAmount: 3800,
    status: 'delivered',
    createdAt: new Date().toISOString(),
    approvedAt: new Date().toISOString(),
  },
  {
    id: 'o2',
    orderNumber: 'ORD-002',
    waiterId: '3',
    waiterName: 'Mary Waiter',
    items: [
      {
        productId: 'p5',
        productName: 'Coca Cola',
        quantity: 3,
        unitPrice: 1000,
        total: 3000,
      },
    ],
    totalAmount: 3000,
    status: 'approved',
    createdAt: new Date().toISOString(),
    approvedAt: new Date().toISOString(),
  },
];

export const MOCK_STOCK_HISTORY: StockHistory[] = [
  {
    id: 's1',
    productId: 'p1',
    productName: 'Primus',
    action: 'add',
    quantity: 20,
    previousQuantity: 30,
    newQuantity: 50,
    date: new Date().toISOString(),
    userId: '2',
    userName: 'John Store Keeper',
  },
  {
    id: 's2',
    productId: 'p4',
    productName: 'Fanta',
    action: 'reduce',
    quantity: 5,
    previousQuantity: 50,
    newQuantity: 45,
    date: new Date().toISOString(),
    userId: '2',
    userName: 'John Store Keeper',
  },
];
