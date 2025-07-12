export interface User {
  id: string;
  name: string;
  email: string;
  address: string;
  role: 'admin' | 'user' | 'store_owner';
  created_at: string;
  updated_at: string;
}

export interface Store {
  id: string;
  name: string;
  email: string;
  address: string;
  owner_id: string;
  average_rating: number;
  total_ratings: number;
  created_at: string;
  updated_at: string;
}

export interface Rating {
  id: string;
  user_id: string;
  store_id: string;
  rating: number;
  created_at: string;
  updated_at: string;
  user?: User;
  store?: Store;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface DashboardStats {
  total_users: number;
  total_stores: number;
  total_ratings: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  name: string;
  email: string;
  address: string;
  password: string;
}

export interface StoreWithRating extends Store {
  user_rating?: number;
}

export interface UserWithRating extends User {
  user_rating?: number;
}