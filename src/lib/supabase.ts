import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://demo.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'demo-key';

// Create a mock client for demo purposes
const createMockClient = () => ({
  from: (table: string) => ({
    select: (columns?: string) => ({
      eq: () => ({ data: null, error: { message: 'Demo mode - please connect to Supabase' } }),
      single: () => ({ data: null, error: { message: 'Demo mode - please connect to Supabase' } }),
      order: () => ({ data: [], error: null }),
      in: () => ({ data: [], error: null })
    }),
    insert: () => ({
      select: () => ({
        single: () => ({ data: null, error: { message: 'Demo mode - please connect to Supabase' } })
      })
    }),
    update: () => ({
      eq: () => ({
        select: () => ({
          single: () => ({ data: null, error: { message: 'Demo mode - please connect to Supabase' } })
        })
      })
    }),
    delete: () => ({
      eq: () => ({ error: { message: 'Demo mode - please connect to Supabase' } })
    })
  })
});

export const supabase = supabaseUrl === 'https://demo.supabase.co' 
  ? createMockClient() as any
  : createClient(supabaseUrl, supabaseKey);