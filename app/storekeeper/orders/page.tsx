'use client';

import { useEffect, useState, useRef } from 'react';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getOrders, updateOrderStatus } from '@/lib/storage';
import { Order } from '@/lib/types';

export default function OrdersManagementPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'delivered'>('all');
  const [newOrderNotification, setNewOrderNotification] = useState<Order | null>(null);
  const [lastOrderCount, setLastOrderCount] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    loadOrders();
    
    // Check for new orders every 5 seconds
    const interval = setInterval(() => {
      checkForNewOrders();
    }, 5000);

    // Create notification sound (using Web Audio API)
    if (typeof window !== 'undefined') {
      audioRef.current = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBi2Izfjalj0NElWu5O6fTg8NUKjh8K9iHQU2j9bzyn0pBSd+zO/biy8IGmS56+OdSgsRVrDk7aBODhFOouHwrGMcBjiP1vPKfisGKIDN792RQAoTXbTo7ahVEwpHnt/yv2wiBi2J0PLaizUJGGO56+OdSwwRVK/k7p9ODhFOoe/uqmMcBjiP1fPJfisGJ37N792RQAoTXbTo7alWEwpHnt/yv2wiBSyJ0PLaizUJGGO56+OdSwsRVK/k7p9ODhBOoe/uqmMcBjiP1fPJfisGJ37N792RQAoTXbTo7alVEwpGnt/yv2wiBSyJ0PLaizUJF2O46+OdSwsQU6/k7p9ODg9Ooe/uqmQdBjeP1fPIffh');
    }

    return () => {
      clearInterval(interval);
    };
  }, []);

  const loadOrders = async () => {
    const data = await getOrders();
    setOrders(data);
    
    if (lastOrderCount === 0) {
      setLastOrderCount(data.length);
    }
  };

  const checkForNewOrders = async () => {
    const data = await getOrders();
    const pendingOrders = data.filter(o => o.status === 'pending');
    
    // Check if there are new orders
    if (data.length > lastOrderCount) {
      const newestOrder = data[0]; // Assuming newest is first
      
      // Show notification
      setNewOrderNotification(newestOrder);
      
      // Play sound
      if (audioRef.current) {
        audioRef.current.play().catch(e => console.log('Audio play failed:', e));
      }
      
      // Browser notification
      if ('Notification' in window && Notification.permission === 'granted') {
        const itemsList = newestOrder.items.map(item => 
          `${item.quantity}x ${item.productName}`
        ).join(', ');
        
        new Notification('🍺 New Order!', {
          body: `${newestOrder.waiterName} ordered: ${itemsList}`,
          icon: '/icon-192x192.svg',
          badge: '/icon-72x72.svg',
          tag: newestOrder.id,
        });
      }
      
      // Hide notification after 10 seconds
      setTimeout(() => {
        setNewOrderNotification(null);
      }, 10000);
    }
    
    setOrders(data);
    setLastOrderCount(data.length);
  };

  const requestNotificationPermission = async () => {
    if ('Notification' in window && Notification.permission === 'default') {
      const permission = await Notification.requestPermission();
      if (permission === 'granted') {
        alert('✅ Notifications enabled! You will be notified of new orders.');
      }
    }
  };

  const dismissNotification = () => {
    setNewOrderNotification(null);
  };

  const handleApproveOrder = async (orderId: string) => {
    await updateOrderStatus(orderId, 'approved');
    await loadOrders();
  };

  const handleDeliverOrder = async (orderId: string) => {
    await updateOrderStatus(orderId, 'delivered');
    await loadOrders();
  };

  const filteredOrders = orders.filter((o) => filter === 'all' || o.status === filter);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Order Management</h1>
            <p className="text-muted-foreground">Review and approve customer orders</p>
          </div>
          <Button onClick={requestNotificationPermission} variant="outline">
            <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            Enable Notifications
          </Button>
        </div>

        {/* New Order Notification Banner */}
        {newOrderNotification && (
          <Card className="border-2 border-amber-500 bg-amber-50 dark:bg-amber-900/20 animate-pulse">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-3xl animate-bounce">🔔</span>
                  <div>
                    <CardTitle className="text-amber-900 dark:text-amber-100">
                      New Order from {newOrderNotification.waiterName}!
                    </CardTitle>
                    <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
                      Order #{newOrderNotification.orderNumber} • Just now
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={dismissNotification}>
                  ✕
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <p className="font-semibold mb-2">Order Items:</p>
                <ul className="space-y-1">
                  {newOrderNotification.items.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="text-2xl">🍺</span>
                      <span className="font-medium">{item.quantity}x {item.productName}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-3 text-lg font-bold border-t pt-2">
                  Total: RWF {newOrderNotification.totalAmount.toLocaleString()}
                </p>
                <Button 
                  onClick={() => {
                    handleApproveOrder(newOrderNotification.id);
                    dismissNotification();
                  }}
                  className="w-full mt-3 bar-gradient text-white"
                  size="lg"
                >
                  Approve Order Now
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filter Buttons */}
        <div className="flex gap-2 flex-wrap">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            onClick={() => setFilter('all')}
          >
            All Orders
          </Button>
          <Button
            variant={filter === 'pending' ? 'default' : 'outline'}
            onClick={() => setFilter('pending')}
          >
            Pending
          </Button>
          <Button
            variant={filter === 'approved' ? 'default' : 'outline'}
            onClick={() => setFilter('approved')}
          >
            Approved
          </Button>
          <Button
            variant={filter === 'delivered' ? 'default' : 'outline'}
            onClick={() => setFilter('delivered')}
          >
            Delivered
          </Button>
        </div>

        {/* Orders Table */}
        <Card>
          <CardHeader>
            <CardTitle>Orders</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {filteredOrders.length === 0 ? (
                <div className="text-center text-muted-foreground py-8">
                  No orders found
                </div>
              ) : (
                filteredOrders.map((order) => (
                  <Card key={order.id}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div>
                          <CardTitle className="text-lg">{order.orderNumber}</CardTitle>
                          <p className="text-sm text-muted-foreground">
                            Waiter: {order.waiterName} • {new Date(order.createdAt).toLocaleString()}
                          </p>
                        </div>
                        <Badge
                          variant={
                            order.status === 'delivered'
                              ? 'default'
                              : order.status === 'approved'
                              ? 'secondary'
                              : 'outline'
                          }
                        >
                          {order.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Product</TableHead>
                            <TableHead>Quantity</TableHead>
                            <TableHead>Unit Price</TableHead>
                            <TableHead>Total</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {order.items.map((item) => (
                            <TableRow key={item.productId}>
                              <TableCell className="font-medium">{item.productName}</TableCell>
                              <TableCell>{item.quantity}</TableCell>
                              <TableCell>RWF {item.unitPrice.toLocaleString()}</TableCell>
                              <TableCell>RWF {item.total.toLocaleString()}</TableCell>
                            </TableRow>
                          ))}
                          <TableRow>
                            <TableCell colSpan={3} className="text-right font-bold">
                              Total Amount:
                            </TableCell>
                            <TableCell className="font-bold">
                              RWF {order.totalAmount.toLocaleString()}
                            </TableCell>
                          </TableRow>
                        </TableBody>
                      </Table>
                      <div className="flex gap-2 mt-4">
                        {order.status === 'pending' && (
                          <Button onClick={() => handleApproveOrder(order.id)}>
                            Approve Order
                          </Button>
                        )}
                        {order.status === 'approved' && (
                          <Button onClick={() => handleDeliverOrder(order.id)} variant="secondary">
                            Mark as Delivered
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
