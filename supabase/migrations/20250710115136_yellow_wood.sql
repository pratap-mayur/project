/*
  # Seed Data for Store Rating System

  1. Demo Users
    - System Administrator
    - Regular Users
    - Store Owners

  2. Demo Stores
    - Various stores with different categories
    - Associated with store owners

  3. Demo Ratings
    - Sample ratings from users for stores
    - Realistic distribution of ratings
*/

-- Insert demo users
INSERT INTO users (id, name, email, address, role) VALUES
  ('00000000-0000-0000-0000-000000000001', 'System Administrator Account', 'admin@demo.com', '123 Admin Street, Tech City, TC 12345', 'admin'),
  ('00000000-0000-0000-0000-000000000002', 'John Michael Smith Anderson', 'user@demo.com', '456 User Avenue, Residential Area, RA 67890', 'user'),
  ('00000000-0000-0000-0000-000000000003', 'Sarah Elizabeth Johnson', 'store@demo.com', '789 Store Boulevard, Business District, BD 54321', 'store_owner'),
  ('00000000-0000-0000-0000-000000000004', 'Michael Robert Davis Wilson', 'mike.wilson@email.com', '321 Oak Street, Suburban Heights, SH 98765', 'user'),
  ('00000000-0000-0000-0000-000000000005', 'Emily Catherine Thompson', 'emily.thompson@email.com', '654 Pine Avenue, Garden District, GD 13579', 'user'),
  ('00000000-0000-0000-0000-000000000006', 'David James Rodriguez Martinez', 'david.martinez@email.com', '987 Maple Drive, Northside Village, NV 24680', 'store_owner'),
  ('00000000-0000-0000-0000-000000000007', 'Jennifer Marie Anderson Brown', 'jennifer.brown@email.com', '147 Elm Street, Eastside Commons, EC 36912', 'user'),
  ('00000000-0000-0000-0000-000000000008', 'Christopher Paul Johnson', 'chris.johnson@email.com', '258 Cedar Lane, Westwood Area, WA 47123', 'store_owner');

-- Insert demo stores
INSERT INTO stores (id, name, email, address, owner_id, average_rating, total_ratings) VALUES
  ('10000000-0000-0000-0000-000000000001', 'The Coffee Corner Café', 'contact@coffeecorner.com', '123 Main Street, Downtown District, DD 12345', '00000000-0000-0000-0000-000000000003', 4.2, 0),
  ('10000000-0000-0000-0000-000000000002', 'Fresh Market Grocery Store', 'info@freshmarket.com', '456 Market Avenue, Shopping Center, SC 67890', '00000000-0000-0000-0000-000000000006', 3.8, 0),
  ('10000000-0000-0000-0000-000000000003', 'BookHaven Literary Store', 'hello@bookhaven.com', '789 Library Street, Cultural Quarter, CQ 54321', '00000000-0000-0000-0000-000000000008', 4.6, 0),
  ('10000000-0000-0000-0000-000000000004', 'TechZone Electronics Hub', 'support@techzone.com', '321 Innovation Drive, Tech Park, TP 98765', '00000000-0000-0000-0000-000000000003', 4.0, 0),
  ('10000000-0000-0000-0000-000000000005', 'Fitness First Gym & Wellness', 'info@fitnessfirst.com', '654 Health Boulevard, Wellness District, WD 13579', '00000000-0000-0000-0000-000000000006', 4.4, 0),
  ('10000000-0000-0000-0000-000000000006', 'Artisan Bakery & Pastries', 'orders@artisanbakery.com', '987 Bread Street, Culinary Quarter, CQ 24680', '00000000-0000-0000-0000-000000000008', 4.8, 0);

-- Insert demo ratings
INSERT INTO ratings (user_id, store_id, rating) VALUES
  -- Coffee Corner ratings
  ('00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000001', 4),
  ('00000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000001', 5),
  ('00000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000001', 4),
  ('00000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000001', 4),
  
  -- Fresh Market ratings
  ('00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000002', 3),
  ('00000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000002', 4),
  ('00000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000002', 4),
  ('00000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000002', 4),
  
  -- BookHaven ratings
  ('00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000003', 5),
  ('00000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000003', 5),
  ('00000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000003', 4),
  
  -- TechZone ratings
  ('00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000004', 4),
  ('00000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000004', 4),
  ('00000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000004', 4),
  
  -- Fitness First ratings
  ('00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000005', 5),
  ('00000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000005', 4),
  ('00000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000005', 4),
  
  -- Artisan Bakery ratings
  ('00000000-0000-0000-0000-000000000002', '10000000-0000-0000-0000-000000000006', 5),
  ('00000000-0000-0000-0000-000000000004', '10000000-0000-0000-0000-000000000006', 5),
  ('00000000-0000-0000-0000-000000000005', '10000000-0000-0000-0000-000000000006', 5),
  ('00000000-0000-0000-0000-000000000007', '10000000-0000-0000-0000-000000000006', 4);