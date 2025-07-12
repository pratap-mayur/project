import { supabase } from './supabase';
import { User, AuthResponse, LoginCredentials, RegisterData } from '../types';

// Demo passwords for validation - stored in localStorage for persistence
const getStoredPasswords = () => {
  const stored = localStorage.getItem('demo_passwords');
  if (stored) {
    return JSON.parse(stored);
  }
  
  // Default passwords
  const defaultPasswords = {
    'admin@demo.com': 'Admin123!',
    'user@demo.com': 'User123!',
    'store@demo.com': 'Store123!'
  };
  
  localStorage.setItem('demo_passwords', JSON.stringify(defaultPasswords));
  return defaultPasswords;
};

const updateStoredPassword = (email: string, newPassword: string) => {
  const passwords = getStoredPasswords();
  passwords[email] = newPassword;
  localStorage.setItem('demo_passwords', JSON.stringify(passwords));
};

const DEMO_PASSWORDS = {
  'admin@demo.com': 'Admin123!',
  'user@demo.com': 'User123!',
  'store@demo.com': 'Store123!'
};

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      // Demo mode - simulate login with predefined users
      const demoUsers = [
        {
          id: '00000000-0000-0000-0000-000000000001',
          name: 'System Administrator Account',
          email: 'admin@demo.com',
          address: '123 Admin Street, Tech City, TC 12345',
          role: 'admin' as const,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: '00000000-0000-0000-0000-000000000002',
          name: 'John Michael Smith Anderson',
          email: 'user@demo.com',
          address: '456 User Avenue, Residential Area, RA 67890',
          role: 'user' as const,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        },
        {
          id: '00000000-0000-0000-0000-000000000003',
          name: 'Sarah Elizabeth Johnson',
          email: 'store@demo.com',
          address: '789 Store Boulevard, Business District, BD 54321',
          role: 'store_owner' as const,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        }
      ];

      const user = demoUsers.find(u => u.email === credentials.email);
      if (!user) {
        throw new Error('Invalid credentials');
      }

      // Validate password in demo mode
      const storedPasswords = getStoredPasswords();
      const expectedPassword = storedPasswords[credentials.email];
      if (credentials.password !== expectedPassword) {
        throw new Error('Invalid credentials');
      }

      const token = `mock-jwt-token-${user.id}`;
      return { user, token };
    } catch (error) {
      throw new Error('Login failed');
    }
  },

  async loginWithSupabase(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', credentials.email)
        .single();

      if (error) throw new Error('Invalid credentials');

      // In a real app, you'd verify the password with bcrypt
      // For demo purposes, we'll simulate password verification
      const user: User = data;
      const token = `mock-jwt-token-${user.id}`;

      return { user, token };
    } catch (error) {
      throw new Error('Login failed');
    }
  },

  async register(userData: RegisterData): Promise<AuthResponse> {
    try {
      // Demo mode - simulate registration
      const newUser: User = {
        id: `demo-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        address: userData.address,
        role: 'user',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const token = `mock-jwt-token-${newUser.id}`;
      return { user: newUser, token };
    } catch (error) {
      throw new Error('Registration failed');
    }
  },

  async registerWithSupabase(userData: RegisterData): Promise<AuthResponse> {
    try {
      const { data, error } = await supabase
        .from('users')
        .insert([{
          name: userData.name,
          email: userData.email,
          address: userData.address,
          role: 'user'
        }])
        .select()
        .single();

      if (error) throw new Error('Registration failed');

      const user: User = data;
      const token = `mock-jwt-token-${user.id}`;

      return { user, token };
    } catch (error) {
      throw new Error('Registration failed');
    }
  },

  async getCurrentUser(): Promise<User | null> {
    const token = localStorage.getItem('token');
    if (!token) return null;

    // Demo mode - return user from token
    const userId = token.replace('mock-jwt-token-', '');

    // Check if it's a demo user
    const demoUsers = [
      {
        id: '00000000-0000-0000-0000-000000000001',
        name: 'System Administrator Account',
        email: 'admin@demo.com',
        address: '123 Admin Street, Tech City, TC 12345',
        role: 'admin' as const,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '00000000-0000-0000-0000-000000000002',
        name: 'John Michael Smith Anderson',
        email: 'user@demo.com',
        address: '456 User Avenue, Residential Area, RA 67890',
        role: 'user' as const,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      },
      {
        id: '00000000-0000-0000-0000-000000000003',
        name: 'Sarah Elizabeth Johnson',
        email: 'store@demo.com',
        address: '789 Store Boulevard, Business District, BD 54321',
        role: 'store_owner' as const,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }
    ];

    const demoUser = demoUsers.find(u => u.id === userId);
    if (demoUser) return demoUser;

    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) return null;
      return data;
    } catch (error) {
      return null;
    }
  },

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  async updatePassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
    try {
      // Get the current user to find their email
      const currentUser = await this.getCurrentUser();
      if (!currentUser) {
        throw new Error('User not found');
      }
      
      // Verify current password
      const storedPasswords = getStoredPasswords();
      const currentStoredPassword = storedPasswords[currentUser.email];
      
      if (currentPassword !== currentStoredPassword) {
        throw new Error('Current password is incorrect');
      }
      
      // Update the password in localStorage
      updateStoredPassword(currentUser.email, newPassword);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));

    } catch (error) {
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('Failed to update password');
    }
  }
};