# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open Application
Open [http://localhost:3000](http://localhost:3000) in your browser

---

## 🎮 Demo Flow

### Try the Complete Workflow:

#### Step 1: Login as Waiter
- Email: `waiter@demo.com`
- Password: `123456`
- Click on the Waiter card or enter credentials

#### Step 2: Create an Order
1. Click "Create New Order"
2. Select products:
   - 2x Primus
   - 1x Fanta
3. Add to cart
4. Review and Submit Order
5. **Status: PENDING** ⏳

#### Step 3: Login as Store Keeper
- Logout from Waiter
- Email: `store@demo.com`
- Password: `123456`

#### Step 4: Approve Order
1. Go to "Orders" from navigation
2. Find the pending order
3. Click "Approve Order"
4. **Status: APPROVED** ✅
5. **Stock automatically reduces!** 📉

#### Step 5: Mark as Delivered
1. Click "Mark as Delivered"
2. **Status: DELIVERED** 🎉

#### Step 6: Login as Admin
- Logout from Store Keeper
- Email: `admin@demo.com`
- Password: `123456`

#### Step 7: View Analytics
1. See updated dashboard statistics
2. Check Sales Report
3. View reduced stock levels
4. Analyze order history

---

## 📱 Key Features to Test

### Admin Features
- ✅ Dashboard with analytics cards
- ✅ Product management (Add/View)
- ✅ User management
- ✅ Sales reports
- ✅ Top products view
- ✅ Recent orders table

### Store Keeper Features
- ✅ Stock management (Add/Reduce)
- ✅ Stock history tracking
- ✅ Order approval workflow
- ✅ Low stock alerts (products < 10 units)
- ✅ Pending orders dashboard

### Waiter Features
- ✅ Quick product selection cards
- ✅ Create orders with cart
- ✅ Order status tracking
- ✅ Personal order history
- ✅ Product search

---

## 🎯 Sample Data Included

### Products (6 items):
- Primus (Beer) - RWF 1,500
- Mutzig (Beer) - RWF 1,500
- Skol (Beer) - RWF 1,200 ⚠️ Low Stock
- Fanta (Soft Drink) - RWF 800
- Coca Cola (Soft Drink) - RWF 1,000
- Heineken (Beer) - RWF 2,500 ⚠️ Low Stock

### Users (3 accounts):
- Admin Boss
- John Store Keeper
- Mary Waiter

### Sample Orders:
- 2 pre-existing orders for demonstration

---

## 💡 Tips

1. **Data Persistence**: All data is stored in browser Local Storage
2. **Clear Data**: Clear browser storage to reset to defaults
3. **Low Stock**: Products with < 10 units show red badges
4. **Order Flow**: Pending → Approved → Delivered
5. **Auto Stock Reduction**: Happens when order is approved
6. **Mobile Responsive**: Try on different screen sizes

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
# Then run dev again
npm run dev
```

### Clear Browser Data
1. Open DevTools (F12)
2. Application → Local Storage
3. Clear all data for localhost:3000

### Rebuild
```bash
npm run build
npm run dev
```

---

## 📂 Project Structure

```
app/
├── admin/              # Admin pages
│   ├── products/      # Product management
│   ├── sales/         # Sales reports
│   └── users/         # User management
├── storekeeper/       # Store keeper pages
│   ├── stock/         # Stock management
│   └── orders/        # Order approval
├── waiter/            # Waiter pages
│   └── create-order/  # Order creation
└── login/             # Authentication

components/
├── ui/                # Shadcn UI components
└── dashboard-layout.tsx  # Main layout

lib/
├── types.ts           # TypeScript types
├── mock-data.ts       # Sample data
├── auth.ts            # Authentication logic
└── storage.ts         # Local storage utils
```

---

## 🎨 Customization

### Change Products
Edit `lib/mock-data.ts` → `MOCK_PRODUCTS`

### Change Users
Edit `lib/mock-data.ts` → `MOCK_USERS`

### Styling
- Colors: `app/globals.css`
- Components: `components/ui/`

---

## 🚀 Production Build

```bash
npm run build
npm start
```

---

## ✅ Checklist

- [ ] Install dependencies
- [ ] Run dev server
- [ ] Test login page
- [ ] Create order as Waiter
- [ ] Approve order as Store Keeper
- [ ] View reports as Admin
- [ ] Test mobile responsive design
- [ ] Test all navigation links

---

## 📞 Need Help?

Check the main README.md for detailed documentation.

Happy testing! 🎉
