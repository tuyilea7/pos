# 🍺 Bar Management System - PWA Edition

## Overview

A professional **Progressive Web App** for bar and restaurant management. Works on phones, tablets, and computers - install it just like a native app!

## 🌐 Live Application

**Production URL**: https://bar-management-system-psi.vercel.app

## 📱 Installation

### Mobile Devices
- **Android**: Open in Chrome → Tap "Install app"
- **iOS**: Open in Safari → Share → Add to Home Screen

### Desktop
- **Windows/Mac/Linux**: Open in Chrome/Edge → Click install icon (⊕)

## 🔐 Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@gmail.com | 12345678 |
| Store Keeper | storekeeper@demo.com | 12345678 |
| Waiter | waiter@demo.com | 12345678 |

## ✨ Features

### Admin Dashboard
- 📊 Sales overview and analytics
- 📦 Product management
- 👥 User management (create/delete)
- 💰 Sales reports
- 📋 Order tracking

### Store Keeper Dashboard
- 📦 Stock management
- ➕ Add/reduce inventory
- 📜 Stock history
- ✅ Order approvals
- ⚠️ Low stock alerts

### Waiter Dashboard
- 🛒 Create customer orders
- ⚡ Quick product selection
- 📋 Order history
- 👁️ Track order status

## 🛠️ Technology Stack

- **Frontend**: Next.js 16 + React 19 + TypeScript
- **UI**: Tailwind CSS + Shadcn Components
- **Database**: Supabase (PostgreSQL)
- **Auth**: Supabase Authentication
- **Hosting**: Vercel
- **PWA**: Service Workers + Web Manifest

## 🚀 Development

### Prerequisites
- Node.js 18+ or 20+
- npm or yarn

### Local Setup

```bash
# Clone the repository
cd bar-management-system

# Install dependencies
npm install

# Create .env.local file with Supabase credentials
# (Copy from .env.local.example)

# Run development server
npm run dev

# Open http://localhost:3000
```

### Build & Deploy

```bash
# Build for production
npm run build

# Deploy to Vercel
vercel --prod
```

## 📁 Project Structure

```
bar-management-system/
├── app/                    # Next.js App Router pages
│   ├── admin/             # Admin dashboard pages
│   ├── storekeeper/       # Store keeper pages
│   ├── waiter/            # Waiter pages
│   └── login/             # Login page
├── components/            # React components
│   ├── ui/               # Shadcn UI components
│   ├── dashboard-layout.tsx
│   └── pwa-install-prompt.tsx
├── lib/                   # Utilities and helpers
│   ├── supabase/         # Supabase client
│   ├── auth.ts           # Authentication
│   ├── storage.ts        # Database queries
│   └── types.ts          # TypeScript types
├── public/               # Static assets
│   ├── manifest.json     # PWA manifest
│   ├── icon-*.svg        # App icons
│   └── generate-icons.html
├── supabase/            # Database schemas
└── scripts/             # Build scripts
```

## 🎨 PWA Features

- ✅ **Installable** - Add to home screen on any device
- ✅ **Offline Ready** - Works without internet (basic functionality)
- ✅ **Fast Loading** - Service worker caching
- ✅ **Auto Updates** - Background updates
- ✅ **Responsive** - Mobile-first design
- ✅ **Secure** - HTTPS only

## 🔧 Configuration

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### PWA Manifest

Edit `public/manifest.json` to customize:
- App name
- Theme colors
- Icon sizes
- Display mode

## 📊 Database Schema

### Tables
- `profiles` - User accounts and roles
- `products` - Product inventory
- `orders` - Customer orders
- `order_items` - Order line items
- `stock_history` - Inventory changes

## 🔐 Security

- Row Level Security (RLS) enabled
- Role-based access control
- Secure authentication
- HTTPS encryption
- Environment variables for secrets

## 📝 Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
```

## 🐛 Troubleshooting

### Install button not showing
- Use supported browser (Chrome/Safari)
- Ensure HTTPS (Vercel handles this)
- Wait a few seconds after page load

### Login issues
- Verify correct email format
- Password is case-sensitive (12345678)
- Check Supabase connection

### Build errors
- Clear `.next` folder: `rm -rf .next`
- Delete node_modules: `rm -rf node_modules`
- Reinstall: `npm install`

## 📚 Documentation

- **[PWA Installation Guide](./PWA_INSTALLATION_GUIDE.md)** - Detailed install instructions
- **[Mobile App Complete](./MOBILE_APP_COMPLETE.md)** - Full feature overview
- **[Quick Start Card](./QUICK_START_CARD.md)** - User quick reference
- **[Production Setup](./PRODUCTION_SETUP.md)** - Backend configuration

## 🎯 Roadmap

Future enhancements:
- [ ] User creation form
- [ ] User edit functionality
- [ ] Product photos
- [ ] Receipt printing
- [ ] Push notifications
- [ ] Advanced analytics
- [ ] Report exports (PDF/Excel)
- [ ] Custom branding

## 📄 License

Private project - All rights reserved

## 👨‍💻 Support

For issues or questions, contact the system administrator.

---

**Built with ❤️ using Next.js and Supabase**
**Version**: 1.0.0 (PWA)
**Last Updated**: June 7, 2026
