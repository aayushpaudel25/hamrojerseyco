import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Validate that the URL is a real HTTP(S) URL (not a placeholder)
function isValidUrl(str: string): boolean {
  try {
    const url = new URL(str);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

// Only create the client if valid credentials are provided
let supabase: SupabaseClient | null = null;
if (isValidUrl(supabaseUrl) && supabaseAnonKey && supabaseAnonKey !== 'your_supabase_anon_key') {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabase };
export const isSupabaseConfigured = !!supabase;

// ============================================================================
// IMAGE UPLOAD HELPERS
// ============================================================================

const BUCKET_NAME = 'jerseys';

/**
 * Upload an image to Supabase Storage.
 * Returns the public URL of the uploaded image.
 */
export async function uploadImage(file: File, folder: string = 'products'): Promise<string | null> {
  if (!supabase) return null;

  const fileExt = file.name.split('.').pop();
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .upload(fileName, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    console.error('Upload error:', error);
    return null;
  }

  const { data: { publicUrl } } = supabase.storage
    .from(BUCKET_NAME)
    .getPublicUrl(fileName);

  return publicUrl;
}

/**
 * Delete an image from Supabase Storage.
 */
export async function deleteImage(url: string): Promise<boolean> {
  if (!supabase) return false;

  // Extract path from URL
  const path = url.split(`${BUCKET_NAME}/`)[1];
  if (!path) return false;

  const { error } = await supabase.storage
    .from(BUCKET_NAME)
    .remove([path]);

  return !error;
}

// ============================================================================
// PRODUCT CRUD
// ============================================================================

export interface SupabaseProduct {
  id?: string;
  name: string;
  club: string;
  club_slug: string;
  type: 'home' | 'away' | 'third' | 'goalkeeper' | 'retro';
  season: string;
  price: number;
  original_price: number | null;
  description: string;
  fabric: string;
  sizes: string[];
  colors: string[];
  in_stock: boolean;
  badge: string | null;
  rating: number;
  review_count: number;
  printing_options: string[];
  images: string[];
  created_at?: string;
  updated_at?: string;
}

export async function getProducts(): Promise<SupabaseProduct[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) { console.error('Fetch products error:', error); return []; }
  return data || [];
}

export async function getProductById(id: string): Promise<SupabaseProduct | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .single();

  if (error) return null;
  return data;
}

export async function getProductsByClub(clubSlug: string): Promise<SupabaseProduct[]> {
  if (!supabase) return [];
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('club_slug', clubSlug)
    .order('created_at', { ascending: false });

  if (error) return [];
  return data || [];
}

export async function createProduct(product: SupabaseProduct): Promise<SupabaseProduct | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('products')
    .insert([{ ...product, updated_at: new Date().toISOString() }])
    .select()
    .single();

  if (error) { console.error('Create product error:', error); return null; }
  return data;
}

export async function updateProduct(id: string, product: Partial<SupabaseProduct>): Promise<SupabaseProduct | null> {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('products')
    .update({ ...product, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) { console.error('Update product error:', error); return null; }
  return data;
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (!supabase) return false;
  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id);

  return !error;
}
