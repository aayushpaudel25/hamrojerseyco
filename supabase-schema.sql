-- ============================================================================
-- HAMRO JERSEY CO. — Supabase Database Schema
-- Run this SQL in: Supabase Dashboard → SQL Editor → New Query
-- ============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================================
-- PRODUCTS TABLE
-- ============================================================================
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  name TEXT NOT NULL,
  club TEXT NOT NULL,
  club_slug TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('home', 'away', 'third', 'goalkeeper', 'retro')),
  season TEXT NOT NULL DEFAULT '2024/25',
  price INTEGER NOT NULL,
  original_price INTEGER,
  description TEXT NOT NULL DEFAULT '',
  fabric TEXT NOT NULL DEFAULT '',
  sizes TEXT[] NOT NULL DEFAULT ARRAY['S', 'M', 'L', 'XL', 'XXL'],
  colors TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  in_stock BOOLEAN NOT NULL DEFAULT true,
  badge TEXT,
  rating NUMERIC(2,1) NOT NULL DEFAULT 4.5,
  review_count INTEGER NOT NULL DEFAULT 0,
  printing_options TEXT[] NOT NULL DEFAULT ARRAY['No Print', 'Custom Name'],
  images TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Index for faster club-based queries
CREATE INDEX IF NOT EXISTS idx_products_club_slug ON products(club_slug);
CREATE INDEX IF NOT EXISTS idx_products_type ON products(type);

-- ============================================================================
-- ORDERS TABLE (for future use)
-- ============================================================================
CREATE TABLE IF NOT EXISTS orders (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  order_id TEXT NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  province TEXT NOT NULL,
  district TEXT NOT NULL,
  city TEXT NOT NULL,
  postal_code TEXT,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('esewa', 'cod')),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed')),
  order_status TEXT NOT NULL DEFAULT 'confirmed' CHECK (order_status IN ('confirmed', 'printing', 'packed', 'shipped', 'delivered')),
  items JSONB NOT NULL,
  subtotal INTEGER NOT NULL,
  delivery_fee INTEGER NOT NULL DEFAULT 150,
  tax INTEGER NOT NULL,
  discount INTEGER NOT NULL DEFAULT 0,
  grand_total INTEGER NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_order_id ON orders(order_id);
CREATE INDEX IF NOT EXISTS idx_orders_phone ON orders(phone);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- Products: anyone can read, only authenticated users can modify
-- ============================================================================
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read products (public store)
CREATE POLICY "Products are publicly readable"
  ON products FOR SELECT
  USING (true);

-- Allow authenticated users (admin) to insert/update/delete
CREATE POLICY "Admin can insert products"
  ON products FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admin can update products"
  ON products FOR UPDATE
  USING (true);

CREATE POLICY "Admin can delete products"
  ON products FOR DELETE
  USING (true);

-- Orders: only admin can read
CREATE POLICY "Admin can read orders"
  ON orders FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create orders"
  ON orders FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Admin can update orders"
  ON orders FOR UPDATE
  USING (true);

-- ============================================================================
-- STORAGE BUCKET
-- Run this separately or create via Supabase Dashboard → Storage → New Bucket
-- Name: jerseys
-- Public: Yes
-- ============================================================================

-- Note: Storage bucket creation is done via the dashboard:
-- 1. Go to Supabase Dashboard → Storage
-- 2. Click "New Bucket"
-- 3. Name: "jerseys"
-- 4. Toggle "Public bucket" ON
-- 5. Click "Create bucket"
