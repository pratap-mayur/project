/*
  # Store Rating System Database Schema

  1. New Tables
    - `users`
      - `id` (uuid, primary key)
      - `name` (text, 20-60 characters)
      - `email` (text, unique)
      - `address` (text, max 400 characters)
      - `role` (enum: admin, user, store_owner)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `stores`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `address` (text)
      - `owner_id` (uuid, foreign key to users)
      - `average_rating` (numeric, default 0)
      - `total_ratings` (integer, default 0)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `ratings`
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to users)
      - `store_id` (uuid, foreign key to stores)
      - `rating` (integer, 1-5)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on all tables
    - Add policies for authenticated users
    - Role-based access control policies

  3. Indexes
    - Performance optimization for common queries
    - Unique constraints where needed
*/

-- Create custom types
CREATE TYPE user_role AS ENUM ('admin', 'user', 'store_owner');

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (length(name) >= 20 AND length(name) <= 60),
  email text UNIQUE NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  address text NOT NULL CHECK (length(address) <= 400),
  role user_role NOT NULL DEFAULT 'user',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create stores table
CREATE TABLE IF NOT EXISTS stores (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (length(name) >= 1),
  email text NOT NULL CHECK (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  address text NOT NULL CHECK (length(address) <= 400),
  owner_id uuid REFERENCES users(id) ON DELETE CASCADE,
  average_rating numeric(3,2) DEFAULT 0.0 CHECK (average_rating >= 0 AND average_rating <= 5),
  total_ratings integer DEFAULT 0 CHECK (total_ratings >= 0),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create ratings table
CREATE TABLE IF NOT EXISTS ratings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  store_id uuid NOT NULL REFERENCES stores(id) ON DELETE CASCADE,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(user_id, store_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_stores_owner_id ON stores(owner_id);
CREATE INDEX IF NOT EXISTS idx_stores_average_rating ON stores(average_rating);
CREATE INDEX IF NOT EXISTS idx_ratings_user_id ON ratings(user_id);
CREATE INDEX IF NOT EXISTS idx_ratings_store_id ON ratings(store_id);
CREATE INDEX IF NOT EXISTS idx_ratings_created_at ON ratings(created_at);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE ratings ENABLE ROW LEVEL SECURITY;

-- Create policies for users table
CREATE POLICY "Users can view all users" ON users
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Users can insert users" ON users
  FOR INSERT TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update own profile" ON users
  FOR UPDATE TO authenticated
  USING (auth.uid()::text = id::text);

CREATE POLICY "Admins can manage all users" ON users
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id::text = auth.uid()::text 
      AND role = 'admin'
    )
  );

-- Create policies for stores table
CREATE POLICY "Everyone can view stores" ON stores
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Store owners can update their stores" ON stores
  FOR UPDATE TO authenticated
  USING (owner_id::text = auth.uid()::text);

CREATE POLICY "Admins can manage all stores" ON stores
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users 
      WHERE id::text = auth.uid()::text 
      AND role = 'admin'
    )
  );

-- Create policies for ratings table
CREATE POLICY "Users can view all ratings" ON ratings
  FOR SELECT TO authenticated
  USING (true);

CREATE POLICY "Users can insert their own ratings" ON ratings
  FOR INSERT TO authenticated
  WITH CHECK (user_id::text = auth.uid()::text);

CREATE POLICY "Users can update their own ratings" ON ratings
  FOR UPDATE TO authenticated
  USING (user_id::text = auth.uid()::text);

CREATE POLICY "Users can delete their own ratings" ON ratings
  FOR DELETE TO authenticated
  USING (user_id::text = auth.uid()::text);

-- Create function to update store ratings
CREATE OR REPLACE FUNCTION update_store_rating()
RETURNS trigger AS $$
BEGIN
  -- Update the store's average rating and total ratings
  UPDATE stores
  SET 
    average_rating = (
      SELECT COALESCE(AVG(rating), 0)
      FROM ratings
      WHERE store_id = COALESCE(NEW.store_id, OLD.store_id)
    ),
    total_ratings = (
      SELECT COUNT(*)
      FROM ratings
      WHERE store_id = COALESCE(NEW.store_id, OLD.store_id)
    ),
    updated_at = now()
  WHERE id = COALESCE(NEW.store_id, OLD.store_id);
  
  RETURN COALESCE(NEW, OLD);
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update store ratings
CREATE TRIGGER update_store_rating_trigger
  AFTER INSERT OR UPDATE OR DELETE ON ratings
  FOR EACH ROW
  EXECUTE FUNCTION update_store_rating();

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at columns
CREATE TRIGGER update_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_stores_updated_at
  BEFORE UPDATE ON stores
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_ratings_updated_at
  BEFORE UPDATE ON ratings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();