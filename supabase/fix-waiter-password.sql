-- Fix Waiter Password
-- This will reset the waiter password to: 12345678
-- Run this in Supabase SQL Editor

-- First, let's check what users we have
SELECT id, email, raw_user_meta_data 
FROM auth.users 
WHERE email LIKE '%waiter%' OR email LIKE '%demo%';

-- If you see the waiter user above, you need to:
-- 1. Go to Supabase Dashboard > Authentication > Users
-- 2. Find: waiter@demo.com
-- 3. Click the 3-dot menu (⋯) next to the user
-- 4. Click "Reset Password"
-- 5. OR Delete the user and recreate with the correct password

-- OPTION 1: Reset via Dashboard (RECOMMENDED)
-- Go to: https://supabase.com/dashboard/project/skrkdpjccyijivupnxlz/auth/users
-- Find waiter@demo.com → Click ⋯ → "Send password reset email" OR "Reset password"

-- OPTION 2: Delete and recreate (if reset doesn't work)
-- 1. Delete waiter@demo.com from Authentication > Users
-- 2. Create new user:
--    Email: waiter@demo.com
--    Password: 12345678
--    Auto Confirm: YES
-- 3. Copy the new User ID
-- 4. Update the profile:

-- UPDATE public.profiles 
-- SET id = 'NEW_USER_ID_HERE'
-- WHERE email = 'waiter@demo.com';
