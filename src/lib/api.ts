import { supabase } from './supabase';
import { User, Store, Rating, DashboardStats, StoreWithRating } from '../types';

export const apiService = {
  // Dashboard stats
  async getDashboardStats(): Promise<DashboardStats> {
    // Demo mode - return mock stats
    return {
      total_users: 8,
      total_stores: 6,
      total_ratings: 21
    };
  },

  async getDashboardStatsFromSupabase(): Promise<DashboardStats> {
    const [usersResult, storesResult, ratingsResult] = await Promise.all([
      supabase.from('users').select('id', { count: 'exact' }),
      supabase.from('stores').select('id', { count: 'exact' }),
      supabase.from('ratings').select('id', { count: 'exact' })
    ]);

    return {
      total_users: usersResult.count || 0,
      total_stores: storesResult.count || 0,
      total_ratings: ratingsResult.count || 0
    };
  },

  // Users
  async getUsers(): Promise<User[]> {
    // Demo mode - return mock users
    return [
      {
        id: '00000000-0000-0000-0000-000000000001',
        name: 'System Administrator Account',
        email: 'admin@demo.com',
        address: '123 Admin Street, Tech City, TC 12345',
        role: 'admin',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '00000000-0000-0000-0000-000000000002',
        name: 'John Michael Smith Anderson',
        email: 'user@demo.com',
        address: '456 User Avenue, Residential Area, RA 67890',
        role: 'user',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '00000000-0000-0000-0000-000000000003',
        name: 'Sarah Elizabeth Johnson',
        email: 'store@demo.com',
        address: '789 Store Boulevard, Business District, BD 54321',
        role: 'store_owner',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];
  },

  async getUsersFromSupabase(): Promise<User[]> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw new Error('Failed to fetch users');
    return data || [];
  },

  async createUser(userData: Partial<User>): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .insert([userData])
      .select()
      .single();

    if (error) throw new Error('Failed to create user');
    return data;
  },

  async updateUser(id: string, userData: Partial<User>): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .update(userData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error('Failed to update user');
    return data;
  },

  async deleteUser(id: string): Promise<void> {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) throw new Error('Failed to delete user');
  },

  // Stores
  async getStores(userId?: string): Promise<StoreWithRating[]> {
    // Demo mode - return mock stores
    const mockStores = [
      {
        id: '10000000-0000-0000-0000-000000000001',
        name: 'The Coffee Corner Café',
        email: 'contact@coffeecorner.com',
        address: '123 Main Street, Downtown District, DD 12345',
        owner_id: '00000000-0000-0000-0000-000000000003',
        average_rating: 4.2,
        total_ratings: 4,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '10000000-0000-0000-0000-000000000002',
        name: 'Fresh Market Grocery Store',
        email: 'info@freshmarket.com',
        address: '456 Market Avenue, Shopping Center, SC 67890',
        owner_id: '00000000-0000-0000-0000-000000000006',
        average_rating: 3.8,
        total_ratings: 4,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '10000000-0000-0000-0000-000000000003',
        name: 'BookHaven Literary Store',
        email: 'hello@bookhaven.com',
        address: '789 Library Street, Cultural Quarter, CQ 54321',
        owner_id: '00000000-0000-0000-0000-000000000008',
        average_rating: 4.6,
        total_ratings: 3,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '10000000-0000-0000-0000-000000000004',
        name: 'TechZone Electronics Hub',
        email: 'support@techzone.com',
        address: '321 Innovation Drive, Tech Park, TP 98765',
        owner_id: '00000000-0000-0000-0000-000000000003',
        average_rating: 4.0,
        total_ratings: 3,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '10000000-0000-0000-0000-000000000005',
        name: 'Fitness First Gym & Wellness',
        email: 'info@fitnessfirst.com',
        address: '654 Health Boulevard, Wellness District, WD 13579',
        owner_id: '00000000-0000-0000-0000-000000000006',
        average_rating: 4.4,
        total_ratings: 3,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '10000000-0000-0000-0000-000000000006',
        name: 'Artisan Bakery & Pastries',
        email: 'orders@artisanbakery.com',
        address: '987 Bread Street, Culinary Quarter, CQ 24680',
        owner_id: '00000000-0000-0000-0000-000000000008',
        average_rating: 4.8,
        total_ratings: 4,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    if (userId === '00000000-0000-0000-0000-000000000002') {
      // Add user ratings for demo user
      return mockStores.map(store => ({
        ...store,
        user_rating: store.id === '10000000-0000-0000-0000-000000000001' ? 4 : undefined
      }));
    }

    return mockStores;
  },

  async getStoresFromSupabase(userId?: string): Promise<StoreWithRating[]> {
    let query = supabase
      .from('stores')
      .select('*')
      .order('created_at', { ascending: false });

    const { data: stores, error } = await query;
    if (error) throw new Error('Failed to fetch stores');

    if (!userId) return stores || [];

    // Get user ratings for these stores
    const storeIds = stores?.map(store => store.id) || [];
    const { data: ratings } = await supabase
      .from('ratings')
      .select('store_id, rating')
      .eq('user_id', userId)
      .in('store_id', storeIds);

    const ratingsMap = new Map(ratings?.map(r => [r.store_id, r.rating]) || []);

    return stores?.map(store => ({
      ...store,
      user_rating: ratingsMap.get(store.id)
    })) || [];
  },

  async createStore(storeData: Partial<Store>): Promise<Store> {
    // Demo mode - simulate store creation
    const newStore: Store = {
      id: `store-${Date.now()}`,
      name: storeData.name || '',
      email: storeData.email || '',
      address: storeData.address || '',
      owner_id: storeData.owner_id || '',
      average_rating: 0,
      total_ratings: 0,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    // In demo mode, we'll just return the new store
    // In a real app, this would be saved to the database
    return newStore;
  },

  async updateStore(id: string, storeData: Partial<Store>): Promise<Store> {
    const { data, error } = await supabase
      .from('stores')
      .update(storeData)
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error('Failed to update store');
    return data;
  },

  async deleteStore(id: string): Promise<void> {
    const { error } = await supabase
      .from('stores')
      .delete()
      .eq('id', id);

    if (error) throw new Error('Failed to delete store');
  },

  // Ratings
  async getRatings(): Promise<Rating[]> {
    const { data, error } = await supabase
      .from('ratings')
      .select(`
        *,
        user:users(*),
        store:stores(*)
      `)
      .order('created_at', { ascending: false });

    if (error) throw new Error('Failed to fetch ratings');
    return data || [];
  },

  async submitRating(userId: string, storeId: string, rating: number): Promise<Rating> {
    // Demo mode - simulate rating submission
    const mockRating: Rating = {
      id: `rating-${Date.now()}`,
      user_id: userId,
      store_id: storeId,
      rating: rating,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    return mockRating;
  },

  async submitRatingToSupabase(userId: string, storeId: string, rating: number): Promise<Rating> {
    // Check if user has already rated this store
    const { data: existingRating } = await supabase
      .from('ratings')
      .select('*')
      .eq('user_id', userId)
      .eq('store_id', storeId)
      .single();

    if (existingRating) {
      // Update existing rating
      const { data, error } = await supabase
        .from('ratings')
        .update({ rating })
        .eq('id', existingRating.id)
        .select()
        .single();

      if (error) throw new Error('Failed to update rating');
      await this.updateStoreRating(storeId);
      return data;
    } else {
      // Create new rating
      const { data, error } = await supabase
        .from('ratings')
        .insert([{ user_id: userId, store_id: storeId, rating }])
        .select()
        .single();

      if (error) throw new Error('Failed to submit rating');
      await this.updateStoreRating(storeId);
      return data;
    }
  },

  async updateStoreRating(storeId: string): Promise<void> {
    const { data: ratings } = await supabase
      .from('ratings')
      .select('rating')
      .eq('store_id', storeId);

    if (ratings && ratings.length > 0) {
      const total = ratings.reduce((sum, r) => sum + r.rating, 0);
      const average = total / ratings.length;

      await supabase
        .from('stores')
        .update({ 
          average_rating: Math.round(average * 10) / 10,
          total_ratings: ratings.length
        })
        .eq('id', storeId);
    }
  },

  // Store owner specific
  async getStoreRatings(storeId: string): Promise<Rating[]> {
    // Demo mode - return mock ratings
    return [
      {
        id: 'rating-1',
        user_id: '00000000-0000-0000-0000-000000000002',
        store_id: storeId,
        rating: 4,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        user: {
          id: '00000000-0000-0000-0000-000000000002',
          name: 'John Michael Smith Anderson',
          email: 'user@demo.com',
          address: '456 User Avenue, Residential Area, RA 67890',
          role: 'user',
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      }
    ];
  },

  async getStoreRatingsFromSupabase(storeId: string): Promise<Rating[]> {
    const { data, error } = await supabase
      .from('ratings')
      .select(`
        *,
        user:users(name, email)
      `)
      .eq('store_id', storeId)
      .order('created_at', { ascending: false });

    if (error) throw new Error('Failed to fetch store ratings');
    return data || [];
  }
};