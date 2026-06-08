-- Add all user profiles to match your Authentication users
-- Run this in Supabase SQL Editor

-- Admin Profile
INSERT INTO public.profiles (id, email, name, role, phone, status)
VALUES (
  '4252ae19-d602-42aa-bbe6-7a2d016ba4ff',
  'admin@gmail.com',
  'System Administrator',
  'admin',
  '+250788000000',
  'active'
)
ON CONFLICT (id) DO UPDATE 
SET email = EXCLUDED.email,
    name = EXCLUDED.name,
    role = EXCLUDED.role,
    phone = EXCLUDED.phone,
    status = EXCLUDED.status;

-- Store Keeper Profile
INSERT INTO public.profiles (id, email, name, role, phone, status)
VALUES (
  '2662335e-102-4eb-875e-c5cb56b9d5f',
  'storekeeper@demo.com',
  'John Store Keeper',
  'storekeeper',
  '+250788234567',
  'active'
)
ON CONFLICT (id) DO UPDATE 
SET email = EXCLUDED.email,
    name = EXCLUDED.name,
    role = EXCLUDED.role,
    phone = EXCLUDED.phone,
    status = EXCLUDED.status;

-- Waiter Profile  
INSERT INTO public.profiles (id, email, name, role, phone, status)
VALUES (
  '4f9a9f5f-a0f3-4eeb-b8ae-b9e3d3fd6bba',
  'waiter@demo.com',
  'Mary Waiter',
  'waiter',
  '+250788345678',
  'active'
)
ON CONFLICT (id) DO UPDATE 
SET email = EXCLUDED.email,
    name = EXCLUDED.name,
    role = EXCLUDED.role,
    phone = EXCLUDED.phone,
    status = EXCLUDED.status;
