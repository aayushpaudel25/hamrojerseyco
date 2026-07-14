'use client';

import { useState } from 'react';
import { Save, Loader2 } from 'lucide-react';
import ImageUploader from './ImageUploader';
import styles from './admin.module.css';
import type { SupabaseProduct } from '@/lib/supabase';

const CLUBS = [
  { slug: 'barcelona', name: 'FC Barcelona' },
  { slug: 'real-madrid', name: 'Real Madrid' },
  { slug: 'psg', name: 'Paris Saint-Germain' },
  { slug: 'arsenal', name: 'Arsenal' },
  { slug: 'man-united', name: 'Manchester United' },
  { slug: 'man-city', name: 'Manchester City' },
  { slug: 'retro', name: 'Retro Collection' },
];

const KIT_TYPES = ['home', 'away', 'third', 'goalkeeper', 'retro'] as const;
const ALL_SIZES = ['S', 'M', 'L', 'XL', 'XXL'];
const BADGES = ['', 'Best Seller', 'New', 'Limited', 'Sale'];

interface ProductFormProps {
  initialData?: Partial<SupabaseProduct>;
  onSubmit: (product: SupabaseProduct) => Promise<void>;
  onCancel: () => void;
  isEditing?: boolean;
}

export default function ProductForm({ initialData, onSubmit, onCancel, isEditing = false }: ProductFormProps) {
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: initialData?.name || '',
    club_slug: initialData?.club_slug || 'barcelona',
    type: initialData?.type || 'home',
    season: initialData?.season || '2024/25',
    price: initialData?.price || 0,
    original_price: initialData?.original_price || 0,
    description: initialData?.description || '',
    fabric: initialData?.fabric || 'Dri-FIT ADV technology, 100% recycled polyester',
    sizes: initialData?.sizes || ['S', 'M', 'L', 'XL', 'XXL'],
    in_stock: initialData?.in_stock ?? true,
    badge: initialData?.badge || '',
    rating: initialData?.rating || 4.5,
    printing_options: initialData?.printing_options || ['No Print', 'Custom Name'],
    images: initialData?.images || [],
  });

  const selectedClub = CLUBS.find(c => c.slug === form.club_slug);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    await onSubmit({
      ...form,
      club: selectedClub?.name || form.club_slug,
      original_price: form.original_price || null,
      badge: form.badge || null,
      colors: [],
      review_count: initialData?.review_count || 0,
    } as SupabaseProduct);

    setSaving(false);
  };

  const toggleSize = (size: string) => {
    setForm(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const handlePrintingChange = (value: string) => {
    const options = value.split(',').map(o => o.trim()).filter(Boolean);
    setForm(prev => ({ ...prev, printing_options: options }));
  };

  return (
    <form className={styles.productForm} onSubmit={handleSubmit}>
      <h2 className={styles.formSectionTitle}>
        {isEditing ? 'Edit Product' : 'Add New Product'}
      </h2>

      {/* Images — Most important, at the top for mobile */}
      <ImageUploader
        images={form.images}
        onChange={(images) => setForm(prev => ({ ...prev, images }))}
      />

      {/* Basic Info */}
      <div className={styles.formSection}>
        <h3 className={styles.formSubtitle}>Basic Info</h3>
        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label className="input-label">Product Name *</label>
            <input
              type="text"
              className="input"
              placeholder="e.g. Barcelona Home Kit 2024/25"
              value={form.name}
              onChange={e => setForm(prev => ({ ...prev, name: e.target.value }))}
              required
              id="product-name"
            />
          </div>

          <div className={styles.field}>
            <label className="input-label">Club *</label>
            <select
              className="select"
              value={form.club_slug}
              onChange={e => setForm(prev => ({ ...prev, club_slug: e.target.value }))}
              id="product-club"
            >
              {CLUBS.map(c => (
                <option key={c.slug} value={c.slug}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label className="input-label">Kit Type *</label>
            <select
              className="select"
              value={form.type}
              onChange={e => setForm(prev => ({ ...prev, type: e.target.value as typeof form.type }))}
              id="product-type"
            >
              {KIT_TYPES.map(t => (
                <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label className="input-label">Season</label>
            <input
              type="text"
              className="input"
              placeholder="2024/25"
              value={form.season}
              onChange={e => setForm(prev => ({ ...prev, season: e.target.value }))}
              id="product-season"
            />
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div className={styles.formSection}>
        <h3 className={styles.formSubtitle}>Pricing (NPR)</h3>
        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label className="input-label">Price (Rs.) *</label>
            <input
              type="number"
              className="input"
              placeholder="2500"
              value={form.price || ''}
              onChange={e => setForm(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
              required
              min={0}
              id="product-price"
            />
          </div>

          <div className={styles.field}>
            <label className="input-label">Original Price (Rs.)</label>
            <input
              type="number"
              className="input"
              placeholder="Leave blank if no discount"
              value={form.original_price || ''}
              onChange={e => setForm(prev => ({ ...prev, original_price: parseInt(e.target.value) || 0 }))}
              min={0}
              id="product-original-price"
            />
          </div>
        </div>
      </div>

      {/* Sizes */}
      <div className={styles.formSection}>
        <h3 className={styles.formSubtitle}>Available Sizes</h3>
        <div className={styles.sizeGrid}>
          {ALL_SIZES.map(size => (
            <button
              key={size}
              type="button"
              className={`${styles.sizeToggle} ${form.sizes.includes(size) ? styles.sizeToggleActive : ''}`}
              onClick={() => toggleSize(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Details */}
      <div className={styles.formSection}>
        <h3 className={styles.formSubtitle}>Details</h3>
        <div className={styles.field}>
          <label className="input-label">Description</label>
          <textarea
            className={`input ${styles.textarea}`}
            placeholder="Product description..."
            value={form.description}
            onChange={e => setForm(prev => ({ ...prev, description: e.target.value }))}
            rows={3}
            id="product-description"
          />
        </div>
        <div className={styles.field}>
          <label className="input-label">Fabric</label>
          <input
            type="text"
            className="input"
            placeholder="e.g. 100% recycled polyester"
            value={form.fabric}
            onChange={e => setForm(prev => ({ ...prev, fabric: e.target.value }))}
            id="product-fabric"
          />
        </div>
        <div className={styles.field}>
          <label className="input-label">Printing Options (comma-separated)</label>
          <input
            type="text"
            className="input"
            placeholder="No Print, Custom Name, Messi #10"
            value={form.printing_options.join(', ')}
            onChange={e => handlePrintingChange(e.target.value)}
            id="product-printing"
          />
        </div>
      </div>

      {/* Status */}
      <div className={styles.formSection}>
        <h3 className={styles.formSubtitle}>Status</h3>
        <div className={styles.formGrid}>
          <div className={styles.field}>
            <label className="input-label">Badge</label>
            <select
              className="select"
              value={form.badge}
              onChange={e => setForm(prev => ({ ...prev, badge: e.target.value }))}
              id="product-badge"
            >
              {BADGES.map(b => (
                <option key={b} value={b}>{b || 'None'}</option>
              ))}
            </select>
          </div>

          <div className={styles.field}>
            <label className="input-label">Rating</label>
            <input
              type="number"
              className="input"
              min={1}
              max={5}
              step={0.1}
              value={form.rating}
              onChange={e => setForm(prev => ({ ...prev, rating: parseFloat(e.target.value) || 4.5 }))}
              id="product-rating"
            />
          </div>
        </div>

        <label className={styles.checkboxLabel}>
          <input
            type="checkbox"
            checked={form.in_stock}
            onChange={e => setForm(prev => ({ ...prev, in_stock: e.target.checked }))}
            id="product-in-stock"
          />
          <span>In Stock</span>
        </label>
      </div>

      {/* Actions */}
      <div className={styles.formActions}>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary btn-lg" disabled={saving} id="product-save-btn">
          {saving ? (
            <><Loader2 size={18} className={styles.spinner} /> Saving...</>
          ) : (
            <><Save size={18} /> {isEditing ? 'Update Product' : 'Add Product'}</>
          )}
        </button>
      </div>
    </form>
  );
}
