// Database utilities with Supabase
import { Product, Order, StockHistory } from './types';
import { supabase } from './supabase/client';

// Products
export async function getProducts(): Promise<Product[]> {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('name');

    if (error) throw error;

    return data.map((p: any) => ({
      id: p.id,
      name: p.name,
      category: p.category,
      stockQuantity: p.stock_quantity,
      price: parseFloat(p.price),
      status: p.status,
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function saveProducts(products: Product[]): Promise<void> {
  // Not used anymore - updates happen individually
  console.log('Use updateProduct or addProduct instead');
}

export async function addProduct(product: Omit<Product, 'id'>): Promise<Product | null> {
  try {
    const { data, error } = await supabase
      .from('products')
      .insert({
        name: product.name,
        category: product.category,
        stock_quantity: product.stockQuantity,
        price: product.price,
        status: product.status,
      })
      .select()
      .single();

    if (error) throw error;

    return {
      id: data.id,
      name: data.name,
      category: data.category,
      stockQuantity: data.stock_quantity,
      price: parseFloat(data.price),
      status: data.status,
    };
  } catch (error) {
    console.error('Error adding product:', error);
    return null;
  }
}

export async function updateProductStock(productId: string, newQuantity: number): Promise<void> {
  try {
    const { error } = await supabase
      .from('products')
      .update({ stock_quantity: newQuantity })
      .eq('id', productId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating stock:', error);
  }
}

// Orders
export async function getOrders(): Promise<Order[]> {
  try {
    const { data: orders, error } = await supabase
      .from('orders')
      .select(`
        *,
        order_items (*)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return orders.map((o: any) => ({
      id: o.id,
      orderNumber: o.order_number,
      waiterId: o.waiter_id,
      waiterName: o.waiter_name,
      items: o.order_items.map((item: any) => ({
        productId: item.product_id,
        productName: item.product_name,
        quantity: item.quantity,
        unitPrice: parseFloat(item.unit_price),
        total: parseFloat(item.total),
      })),
      totalAmount: parseFloat(o.total_amount),
      status: o.status,
      createdAt: o.created_at,
      approvedAt: o.approved_at,
    }));
  } catch (error) {
    console.error('Error fetching orders:', error);
    return [];
  }
}

export async function saveOrders(orders: Order[]): Promise<void> {
  // Not used anymore - updates happen individually
  console.log('Use addOrder or updateOrderStatus instead');
}

export async function addOrder(order: Order): Promise<void> {
  try {
    console.log('📝 Creating order:', order.orderNumber);
    
    // Insert order (let Supabase generate the ID)
    const { data: orderData, error: orderError } = await supabase
      .from('orders')
      .insert({
        order_number: order.orderNumber,
        waiter_id: order.waiterId,
        waiter_name: order.waiterName,
        total_amount: order.totalAmount,
        status: order.status,
      })
      .select()
      .single();

    if (orderError) {
      console.error('❌ Order insert failed:', orderError);
      throw orderError;
    }

    console.log('✅ Order created in database:', orderData);

    // Insert order items
    const items = order.items.map((item) => ({
      order_id: orderData.id,
      product_id: item.productId,
      product_name: item.productName,
      quantity: item.quantity,
      unit_price: item.unitPrice,
      total: item.total,
    }));

    console.log('📦 Adding order items:', items.length, 'items');

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(items);

    if (itemsError) {
      console.error('❌ Order items insert failed:', itemsError);
      throw itemsError;
    }
    
    console.log('✅ Order completed successfully!');
  } catch (error) {
    console.error('❌ Error adding order:', error);
    throw error; // Re-throw so UI can show error
  }
}

export async function updateOrderStatus(orderId: string, status: Order['status']): Promise<void> {
  try {
    const updateData: any = { status };
    
    if (status === 'approved') {
      updateData.approved_at = new Date().toISOString();
      
      // Get order items to reduce stock
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .select('*, order_items(*)')
        .eq('id', orderId)
        .single();

      if (orderError) throw orderError;

      // Reduce stock for each item
      for (const item of order.order_items) {
        const { data: product } = await supabase
          .from('products')
          .select('stock_quantity')
          .eq('id', item.product_id)
          .single();

        if (product) {
          const newQuantity = Math.max(0, product.stock_quantity - item.quantity);
          await updateProductStock(item.product_id, newQuantity);
        }
      }
    }

    if (status === 'delivered') {
      updateData.delivered_at = new Date().toISOString();
    }

    const { error } = await supabase
      .from('orders')
      .update(updateData)
      .eq('id', orderId);

    if (error) throw error;
  } catch (error) {
    console.error('Error updating order status:', error);
  }
}

// Stock History
export async function getStockHistory(): Promise<StockHistory[]> {
  try {
    const { data, error } = await supabase
      .from('stock_history')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data.map((h: any) => ({
      id: h.id,
      productId: h.product_id,
      productName: h.product_name,
      action: h.action,
      quantity: h.quantity,
      previousQuantity: h.previous_quantity,
      newQuantity: h.new_quantity,
      date: h.created_at,
      userId: h.user_id,
      userName: h.user_name,
    }));
  } catch (error) {
    console.error('Error fetching stock history:', error);
    return [];
  }
}

export async function saveStockHistory(history: StockHistory[]): Promise<void> {
  // Not used anymore
  console.log('Use addStockHistory instead');
}

export async function addStockHistory(entry: StockHistory): Promise<void> {
  try {
    const { error } = await supabase
      .from('stock_history')
      .insert({
        product_id: entry.productId,
        product_name: entry.productName,
        action: entry.action,
        quantity: entry.quantity,
        previous_quantity: entry.previousQuantity,
        new_quantity: entry.newQuantity,
        user_id: entry.userId,
        user_name: entry.userName,
      });

    if (error) throw error;
  } catch (error) {
    console.error('Error adding stock history:', error);
  }
}

// Initialize data (for backward compatibility, now does nothing)
export function initializeData(): void {
  console.log('Using Supabase - no initialization needed');
}
