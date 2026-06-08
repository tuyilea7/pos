'use client';

import { useEffect, useState } from 'react';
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
import { getProducts, updateProductStock, addStockHistory, getStockHistory } from '@/lib/storage';
import { getCurrentUser } from '@/lib/auth';
import { Product, StockHistory } from '@/lib/types';

export default function StockManagementPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [stockHistory, setStockHistory] = useState<StockHistory[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(0);
  const [action, setAction] = useState<'add' | 'reduce'>('add');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const productsData = await getProducts();
    const historyData = await getStockHistory();
    setProducts(productsData);
    setStockHistory(historyData);
  };

  const handleStockUpdate = async () => {
    if (!selectedProduct || quantity <= 0) return;

    const user = await getCurrentUser();
    if (!user) return;

    const previousQuantity = selectedProduct.stockQuantity;
    const newQuantity =
      action === 'add'
        ? previousQuantity + quantity
        : Math.max(0, previousQuantity - quantity);

    await updateProductStock(selectedProduct.id, newQuantity);

    const historyEntry: StockHistory = {
      id: `s${Date.now()}`,
      productId: selectedProduct.id,
      productName: selectedProduct.name,
      action,
      quantity,
      previousQuantity,
      newQuantity,
      date: new Date().toISOString(),
      userId: user.id,
      userName: user.name,
    };

    await addStockHistory(historyEntry);
    await loadData();
    setShowModal(false);
    setQuantity(0);
    setSelectedProduct(null);
  };

  const openModal = (product: Product, stockAction: 'add' | 'reduce') => {
    setSelectedProduct(product);
    setAction(stockAction);
    setShowModal(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Stock Management</h1>
          <p className="text-muted-foreground">Add or reduce product stock quantities</p>
        </div>

        {/* Stock Update Modal */}
        {showModal && selectedProduct && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>
                  {action === 'add' ? 'Add Stock' : 'Reduce Stock'}: {selectedProduct.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">Current Stock: {selectedProduct.stockQuantity} units</p>
                </div>
                <div>
                  <label className="text-sm font-medium">Quantity</label>
                  <Input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 0)}
                    placeholder="Enter quantity"
                  />
                </div>
                <div className="flex gap-2">
                  <Button onClick={handleStockUpdate} className="flex-1">
                    {action === 'add' ? 'Add Stock' : 'Reduce Stock'}
                  </Button>
                  <Button onClick={() => setShowModal(false)} variant="outline" className="flex-1">
                    Cancel
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Current Stock */}
        <Card>
          <CardHeader>
            <CardTitle>Current Stock Levels</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Current Quantity</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>{product.category}</TableCell>
                    <TableCell>
                      <Badge variant={product.stockQuantity < 10 ? 'destructive' : 'default'}>
                        {product.stockQuantity} units
                      </Badge>
                    </TableCell>
                    <TableCell>RWF {product.price.toLocaleString()}</TableCell>
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openModal(product, 'add')}
                        >
                          Add
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openModal(product, 'reduce')}
                        >
                          Reduce
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Stock History */}
        <Card>
          <CardHeader>
            <CardTitle>Stock History</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Product</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Quantity</TableHead>
                  <TableHead>Previous</TableHead>
                  <TableHead>New</TableHead>
                  <TableHead>User</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {stockHistory.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center text-muted-foreground">
                      No stock history available
                    </TableCell>
                  </TableRow>
                ) : (
                  stockHistory.slice().reverse().map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell>
                        {new Date(entry.date).toLocaleString()}
                      </TableCell>
                      <TableCell className="font-medium">{entry.productName}</TableCell>
                      <TableCell>
                        <Badge variant={entry.action === 'add' ? 'default' : 'secondary'}>
                          {entry.action}
                        </Badge>
                      </TableCell>
                      <TableCell>{entry.quantity}</TableCell>
                      <TableCell>{entry.previousQuantity}</TableCell>
                      <TableCell>{entry.newQuantity}</TableCell>
                      <TableCell>{entry.userName}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
