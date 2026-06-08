# 🔧 Fix Waiter Password

The waiter password is not working. Follow these steps to reset it:

---

## ✅ QUICK FIX (5 minutes)

### Step 1: Open Supabase Dashboard

Go to: https://supabase.com/dashboard/project/skrkdpjccyijivupnxlz/auth/users

### Step 2: Find the Waiter User

Look for user with email: **waiter@demo.com**

### Step 3: Reset Password

**Option A: Reset Password (Easiest)**
1. Click the **3-dot menu (⋯)** next to waiter@demo.com
2. Click **"Reset Password"** or **"Send Magic Link"**
3. Set new password to: **12345678**
4. Make sure **"Auto Confirm User"** is checked

**Option B: Delete & Recreate (If Option A doesn't work)**
1. Click the **3-dot menu (⋯)** next to waiter@demo.com
2. Click **"Delete User"**
3. Click **"Add User"** button (top right)
4. Fill in:
   - **Email**: waiter@demo.com
   - **Password**: 12345678
   - **Auto Confirm User**: ✅ YES (check this!)
5. Click **"Create User"**

### Step 4: Update Profile (Only if you recreated the user)

If you deleted and recreated the user, you need to update the profile:

1. Copy the **new User ID** (shows after creating user)
2. Go to: **SQL Editor** in Supabase
3. Run this SQL (replace the ID):

```sql
-- Replace 'NEW_USER_ID' with the actual ID you copied
UPDATE public.profiles 
SET id = 'NEW_USER_ID'
WHERE email = 'waiter@demo.com';
```

### Step 5: Test Login

1. Go to: https://bar-management-system-psi.vercel.app
2. Login with:
   - Email: **waiter@demo.com**
   - Password: **12345678**
3. Should work now! ✅

---

## 🔍 Check All User Passwords

If you want to verify all users are set correctly:

| User | Email | Password | Status |
|------|-------|----------|--------|
| Admin | admin@gmail.com | 12345678 | ✅ Working |
| Store Keeper | storekeeper@demo.com | 12345678 | ? (test it) |
| Waiter | waiter@demo.com | 12345678 | ❌ Not working |

---

## 💡 Alternative: Use SQL to Check Users

Run this in Supabase SQL Editor:

```sql
-- Check all authentication users
SELECT 
  id, 
  email, 
  created_at,
  confirmed_at,
  email_confirmed_at
FROM auth.users
ORDER BY created_at;
```

This will show:
- All users in your database
- Whether they're confirmed
- Their User IDs

---

## 🚨 Common Issues

### Issue 1: User Not Confirmed
**Solution**: In Authentication > Users, make sure the user has a ✅ green checkmark (confirmed)

### Issue 2: Wrong Email
**Solution**: Make sure you're using **waiter@demo.com** not **waiter@gmail.com**

### Issue 3: Case Sensitivity
**Solution**: Email should be lowercase: **waiter@demo.com**

### Issue 4: Profile Missing
**Solution**: User exists in Authentication but not in Profiles table

Check with this SQL:
```sql
SELECT * FROM public.profiles WHERE email = 'waiter@demo.com';
```

If no results, the profile is missing. Create it:
```sql
INSERT INTO public.profiles (id, email, name, role, phone, status)
VALUES (
  'USER_ID_FROM_AUTH_TABLE',
  'waiter@demo.com',
  'Mary Waiter',
  'waiter',
  '+250788345678',
  'active'
);
```

---

## ✅ After Fixing

Once fixed, update your team's credentials document:

**Correct Login Info:**
- **Admin**: admin@gmail.com / 12345678 ✅
- **Store Keeper**: storekeeper@demo.com / 12345678 ✅
- **Waiter**: waiter@demo.com / 12345678 ✅

---

Need help? Let me know which step you're stuck on!
