'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardLayout } from '@/components/dashboard-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getProducts, addOrder } from '@/lib/storage';
import { getCurrentUser } from '@/lib/auth';
import { Product, OrderItem, Order } from '@/lib/types';

export default function CreateOrderPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await getProducts();
    setProducts(data.filter(p => p.status === 'available'));
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = () => {
    if (!selectedProduct || quantity <= 0) return;

    const existingItem = cart.find((item) => item.productId === selectedProduct.id);

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.productId === selectedProduct.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
                total: (item.quantity + quantity) * item.unitPrice,
              }
            : item
        )
      );
    } else {
      const newItem: OrderItem = {
        productId: selectedProduct.id,
        productName: selectedProduct.name,
        quantity,
        unitPrice: selectedProduct.price,
        total: quantity * selectedProduct.price,
      };
      setCart([...cart, newItem]);
    }

    setSelectedProduct(null);
    setQuantity(1);
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.productId !== productId));
  };

  const updateCartQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart(
      cart.map((item) =>
        item.productId === productId
          ? {
              ...item,
              quantity: newQuantity,
              total: newQuantity * item.unitPrice,
            }
          : item
      )
    );
  };

  const calculateTotal = () => {
    return cart.reduce((acc, item) => acc + item.total, 0);
  };

  const submitOrder = async () => {
    if (cart.length === 0) return;

    const user = await getCurrentUser();
    if (!user) {
      router.push('/login');
      return;
    }

    // Generate proper UUID instead of timestamp-based ID
    const orderId = crypto.randomUUID();
    const orderNumber = `ORD-${Date.now().toString().slice(-6)}`;

    const order: Order = {
      id: orderId,
      orderNumber: orderNumber,
      waiterId: user.id,
      waiterName: user.name,
      items: cart,
      totalAmount: calculateTotal(),
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    console.log('Creating order:', order);

    try {
      await addOrder(order);
      alert(`✅ Order ${order.orderNumber} created successfully!`);
      router.push('/waiter');
    } catch (error: any) {
      console.error('Error creating order:', error);
      alert(`❌ Failed to create order: ${error.message || 'Please try again.'}`);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create New Order</h1>
          <p className="text-muted-foreground">Select products and create an order</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Product Selection */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Step 1: Select Product</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="max-h-96 overflow-y-auto space-y-2">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => setSelectedProduct(product)}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedProduct?.id === product.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">{product.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">RWF {product.price.toLocaleString()}</p>
                          <Badge variant="secondary" className="text-xs">
                            {product.stockQuantity} left
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {selectedProduct && (
              <Card>
                <CardHeader>
                  <CardTitle>Step 2: Enter Quantity</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="font-medium mb-2">Selected: {selectedProduct.name}</p>
                    <p className="text-sm text-muted-foreground mb-3">
                      Available: {selectedProduct.stockQuantity} units
                    </p>
                    
                    {/* Mobile-friendly quantity selector */}
                    <div className="flex items-center gap-4">
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="h-12 w-12 text-xl"
                      >
                        −
                      </Button>
                      <Input
                        type="number"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        min="1"
                        max={selectedProduct.stockQuantity}
                        value={quantity}
                        onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                        className="text-center text-xl font-bold h-12"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="lg"
                        onClick={() => setQuantity(Math.min(selectedProduct.stockQuantity, quantity + 1))}
                        className="h-12 w-12 text-xl"
                      >
                        +
                      </Button>
                    </div>
                  </div>
                  <Button onClick={addToCart} className="w-full" size="lg">
                    Add to Cart
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Cart */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Step 3: Review Cart</CardTitle>
              </CardHeader>
              <CardContent>
                {cart.length === 0 ? (
                  <div className="text-center text-muted-foreground py-8">
                    Cart is empty. Add products to get started.
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Product</TableHead>
                          <TableHead>Qty</TableHead>
                          <TableHead>Price</TableHead>
                          <TableHead>Total</TableHead>
                          <TableHead></TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {cart.map((item) => (
                          <TableRow key={item.productId}>
                            <TableCell className="font-medium">{item.productName}</TableCell>
                            <TableCell>
                              <Input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) =>
                                  updateCartQuantity(
                                    item.productId,
                                    parseInt(e.target.value) || 0
                                  )
                                }
                                className="w-16"
                              />
                            </TableCell>
                            <TableCell>RWF {item.unitPrice.toLocaleString()}</TableCell>
                            <TableCell>RWF {item.total.toLocaleString()}</TableCell>
                            <TableCell>
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => removeFromCart(item.productId)}
                              >
                                ✕
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Items:</span>
                    <span className="font-medium">{cart.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Quantity:</span>
                    <span className="font-medium">
                      {cart.reduce((acc, item) => acc + item.quantity, 0)}
                    </span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total Amount:</span>
                    <span>RWF {calculateTotal().toLocaleString()}</span>
                  </div>
                </div>
                <Button
                  onClick={submitOrder}
                  disabled={cart.length === 0}
                  className="w-full"
                  size="lg"
                >
                  Submit Order
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
