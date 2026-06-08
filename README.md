# Bar Stock & Order Management System

A modern, responsive web application for bar/restaurant stock and ordering management with real-time database integration.

🔗 **Live Demo:** [https://bar-management-system-psi.vercel.app](https://bar-management-system-psi.vercel.app)

## 🚀 Features

### Authentication
- Role-based login system with Supabase Auth (Admin, Store Keeper, Waiter)
- Secure authentication and authorization
- Row Level Security (RLS) policies

### Admin Dashboard
- Overview statistics (Total Products, Stock, Orders, Sales)
- Quick action buttons
- Sales analytics and reporting
- Product management
- User management
- Top products by stock
- Recent orders view

### Store Keeper Module
- Stock management (Add/Reduce stock)
- Stock history tracking
- Order approval system
- Low stock alerts (< 10 units)
- Product inventory overview

### Waiter Module
- Quick product selection cards
- Create new orders
- Cart management
- Order tracking by status
- Personal order history

### Order Management
- Order status workflow: Pending → Approved → Delivered
- Automatic stock reduction on approval
- Detailed order views with line items
- Real-time order tracking

## 🛠️ Tech Stack

- **Framework:** Next.js 16 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** Shadcn UI
- **Database:** Supabase (PostgreSQL)
- **Authentication:** Supabase Auth
- **PWA:** next-pwa (Installable on devices)
- **Deployment:** Vercel

## 📦 Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/tuyilea7/pos.git
cd pos
```

### 2. Install dependencies
```bash
npm install
```

### 3. Set up Supabase

1. Create a Supabase account at [supabase.com](https://supabase.com)
2. Create a new project
3. Run the SQL schema from `supabase/schema.sql` in the SQL Editor
4. Copy your project credentials

### 4. Configure Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

See `.env.local.example` for reference.

### 5. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Create Users in Supabase

Go to Supabase Dashboard → Authentication → Users and create:
- Admin user (with admin role in profiles table)
- Store Keeper user (with storekeeper role)
- Waiter user (with waiter role)

**Note:** All passwords must be at least 8 characters.

## 🔐 Demo Accounts (Live Demo)

| Role | Email | Password |
|------|-------|----------|
| Admin (Boss) | admin@gmail.com | 12345678 |
| Store Keeper | storekeeper@demo.com | 12345678 |
| Waiter | waiter@demo.com | 12345678 |

## 📱 Progressive Web App (PWA)

- **Installable** on smartphones and desktops
- Mobile-first responsive design
- Desktop: Sidebar navigation
- Mobile: Bottom navigation + hamburger menu
- Works offline (limited functionality)
- Bar-themed UI with amber/gold colors
- Animated icons and transitions

## 🎯 Demo Flow

1. **Login as Waiter** → Create order (2 Primus, 1 Fanta)
2. Order appears as **Pending**
3. **Login as Store Keeper** → Approve Order
4. Stock automatically decreases
5. **Login as Admin** → View updated sales and reports

## 📊 Key Pages

### Admin
- `/admin` - Dashboard with analytics
- `/admin/products` - Product management
- `/admin/users` - User management
- `/admin/sales` - Sales reports

### Store Keeper
- `/storekeeper` - Dashboard with low stock alerts
- `/storekeeper/stock` - Stock management
- `/storekeeper/orders` - Order approval

### Waiter
- `/waiter` - Dashboard with quick product access
- `/waiter/create-order` - Create new orders

## 🎨 UI Features

- Clean, professional POS design
- Modern cards and tables
- Status badges (color-coded)
- Smooth animations
- Dark mode ready (Tailwind support)
- Responsive grid layouts

## 💾 Database Schema

The application uses Supabase (PostgreSQL) with the following tables:

- **profiles** - User profiles with roles
- **products** - Product catalog with stock levels
- **orders** - Customer orders
- **order_items** - Order line items
- **stock_history** - Stock movement tracking

All tables have Row Level Security (RLS) policies for role-based access control.

## 🔄 Order Workflow

```
Create Order (Waiter)
    ↓
Pending Status
    ↓
Approve (Store Keeper)
    ↓
Stock Reduction
    ↓
Approved Status
    ↓
Mark Delivered (Store Keeper)
    ↓
Completed
```

## 📝 Key Features

- **Real-time database** with Supabase PostgreSQL
- **Secure authentication** with role-based access
- **Automatic stock management** - stock reduces on order approval
- **User management** - Admin can delete users
- **Low stock alerts** - warnings at < 10 units
- **Order workflow** - Pending → Approved → Delivered
- **Sales reports** - Track daily sales and top products
- **PWA support** - Install as mobile/desktop app

## 🚧 Future Enhancements

- Payment processing integration
- Receipt printing
- Advanced analytics and charts
- Multi-language support (French, Kinyarwanda)
- Export reports (PDF/Excel)
- Push notifications for orders
- Barcode scanning
- Customer management

## 📄 Documentation

- `PRODUCTION_SETUP.md` - Detailed Supabase setup guide
- `HOW_TO_INSTALL_APP.md` - PWA installation instructions
- `supabase/schema.sql` - Complete database schema

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.
