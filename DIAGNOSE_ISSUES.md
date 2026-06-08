# 🔧 Diagnose and Fix App Issues

## 🎯 Quick Test

Open this URL in your browser to run diagnostics:

```
https://bar-management-system-psi.vercel.app/test-connection
```

This will show you exactly what's working and what's not.

---

## ✅ What to Check

The diagnostic page will test:

1. **Environment Variables** - Are Supabase credentials set?
2. **Database Connection** - Can the app connect to Supabase?
3. **Products Loading** - Can it fetch products from database?
4. **Orders Loading** - Can it fetch orders?
5. **Authentication** - Is user logged in?

---

## 🐛 Common Issues & Fixes

### Issue 1: "Environment variables NOT SET"

**Symptoms:**
- Nothing loads
- Empty pages
- No products, no orders

**Fix:**
```bash
# Add environment variables to Vercel
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production

# Then redeploy
vercel --prod
```

---

### Issue 2: "Database connection FAILED"

**Symptoms:**
- Login works but no data loads
- Products page is empty
- Orders don't save

**Fix:**
1. Check Supabase project is running
2. Go to: https://supabase.com/dashboard/project/skrkdpjccyijivupnxlz
3. Check if project is paused (unpause it)
4. Verify API URL matches environment variable

---

### Issue 3: "NOT LOGGED IN" when logged in

**Symptoms:**
- Can login but redirects back
- Dashboard shows but no data
- "Unauthorized" errors

**Fix:**
1. Clear browser cache and cookies
2. Login again
3. Check browser console for errors (F12)

---

### Issue 4: Orders not saving

**Symptoms:**
- Can create order
- Click "Submit Order"
- Nothing happens or error appears

**Possible Causes:**
1. **Database RLS (Row Level Security) issue**
2. **Missing permissions**
3. **Auth token expired**

**Fix:**

Run this SQL in Supabase SQL Editor:

```sql
-- Check if RLS policies exist
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename IN ('orders', 'order_items');

-- If no policies, you need to add them
-- See: supabase/schema.sql for correct policies
```

---

### Issue 5: Stock not updating

**Symptoms:**
- Orders approved but stock stays same
- Can't add/reduce stock
- Stock history not recording

**Fix:**

Check database triggers:

```sql
-- In Supabase SQL Editor
SELECT * FROM stock_history ORDER BY created_at DESC LIMIT 10;

-- If empty, stock updates aren't recording
-- Trigger might be missing
```

---

## 📋 Step-by-Step Diagnosis

### Step 1: Run Diagnostics

1. Go to: https://bar-management-system-psi.vercel.app/test-connection
2. Look at the status indicators
3. Screenshot the results

### Step 2: Check Environment Variables

1. Go to Vercel Dashboard: https://vercel.com/tuyilea7-3128s-projects/bar-management-system/settings/environment-variables
2. Verify these exist:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. If missing, add them and redeploy

### Step 3: Test Basic Functions

1. **Login Test**
   - Go to: https://bar-management-system-psi.vercel.app/login
   - Login as admin: admin@gmail.com / 12345678
   - Should redirect to dashboard

2. **Products Test**
   - Go to Products page
   - Should see 6 products (Primus, Mutzig, etc.)
   - If empty → database connection issue

3. **Create Order Test**
   - Login as waiter
   - Go to Create Order
   - Add products to cart
   - Click Submit
   - Check if order appears in Orders page

4. **Stock Management Test**
   - Login as storekeeper
   - Go to Stock page
   - Try adding stock to a product
   - Check if it updates

### Step 4: Check Browser Console

1. Press **F12** (Developer Tools)
2. Click **Console** tab
3. Look for red error messages
4. Common errors:
   - `Failed to fetch` → API issue
   - `401 Unauthorized` → Auth issue
   - `CORS error` → Supabase config issue

---

## 🔍 Advanced Debugging

### Check Supabase Directly

1. Go to Supabase Dashboard
2. Click "Table Editor"
3. Check these tables:
   - `products` → Should have 6 rows
   - `profiles` → Should have 3 users
   - `orders` → Check if orders are saving
   - `order_items` → Check if order items exist

### Test Database Queries

Run these in Supabase SQL Editor:

```sql
-- Count products
SELECT COUNT(*) FROM products;
-- Expected: 6

-- Count users
SELECT COUNT(*) FROM profiles;
-- Expected: 3

-- Count orders
SELECT COUNT(*) FROM orders;
-- Expected: varies

-- Check recent orders
SELECT * FROM orders ORDER BY created_at DESC LIMIT 5;
```

---

## 🚨 Emergency Reset

If everything is broken:

```bash
# 1. Reset environment variables
vercel env rm NEXT_PUBLIC_SUPABASE_URL production
vercel env rm NEXT_PUBLIC_SUPABASE_ANON_KEY production

vercel env add NEXT_PUBLIC_SUPABASE_URL production
# Value: https://skrkdpjccyijivupnxlz.supabase.co

vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
# Value: sb_publishable_K7OGesJQ9mLwNHtfZ0sGAw_jZhNgvwE

# 2. Rebuild and redeploy
npm run build
vercel --prod

# 3. Test again
# https://bar-management-system-psi.vercel.app/test-connection
```

---

## 📞 Get Help

If still not working, provide these details:

1. Screenshot of `/test-connection` page
2. Browser console errors (F12 → Console)
3. Which specific feature doesn't work
4. What happens when you try to use it

---

**Most common fix: Environment variables not set in Vercel!**

Check the diagnostics page first:
👉 https://bar-management-system-psi.vercel.app/test-connection
