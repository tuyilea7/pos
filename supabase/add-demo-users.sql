-- Add Store Keeper and Waiter Demo Users
-- Run this SQL in Supabase SQL Editor after creating the auth users

-- INSTRUCTIONS:
-- 1. First, create users in Authentication > Users:
--    - Store Keeper: store@demo.com / password123
--    - Waiter: waiter@demo.com / password123
-- 2. Copy their User IDs
-- 3. Replace the IDs below with the actual IDs
-- 4. Run this SQL

-- Store Keeper Profile
INSERT INTO public.profiles (id, email, name, role, phone, status)
VALUES (
  'REPLACE_WITH_STOREKEEPER_USER_ID',
  'store@demo.com',
  'John Store Keeper',
  'storekeeper',
  '+250788234567',
  'active'
);

-- Waiter Profile
INSERT INTO public.profiles (id, email, name, role, phone, status)
VALUES (
  'REPLACE_WITH_WAITER_USER_ID',
  'waiter@demo.com',
  'Mary Waiter',
  'waiter',
  '+250788345678',
  'active'
);
