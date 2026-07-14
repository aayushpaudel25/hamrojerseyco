'use client';

import { useState, useEffect, useCallback } from 'react';
import { Package, Edit2, Trash2, Search, AlertTriangle } from 'lucide-react';
import { AdminAuthGate, AdminLayout } from '@/components/admin/AdminLayout';
import ProductForm from '@/components/admin/ProductForm';
import {
  isSupabaseConfigured,
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  type SupabaseProduct,
} from '@/lib/supabase';
import { formatPrice } from '@/lib/data';
import styles from '@/components/admin/admin.module.css';

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [products, setProducts] = useState<SupabaseProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState<SupabaseProduct | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SupabaseProduct | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const data = await getProducts();
    setProducts(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleAddProduct = async (product: SupabaseProduct) => {
    const created = await createProduct(product);
    if (created) {
      await fetchProducts();
      setActiveTab('products');
    }
  };

  const handleUpdateProduct = async (product: SupabaseProduct) => {
    if (!editingProduct?.id) return;
    const updated = await updateProduct(editingProduct.id, product);
    if (updated) {
      await fetchProducts();
      setEditingProduct(null);
      setActiveTab('products');
    }
  };

  const handleDeleteProduct = async () => {
    if (!deleteTarget?.id) return;
    const success = await deleteProduct(deleteTarget.id);
    if (success) {
      await fetchProducts();
    }
    setDeleteTarget(null);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.club.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const clubs = [...new Set(products.map(p => p.club))];
  const inStock = products.filter(p => p.in_stock).length;

  return (
    <AdminAuthGate>
      <AdminLayout activeTab={activeTab} onTabChange={(tab) => { setActiveTab(tab); setEditingProduct(null); }}>

        {/* Supabase Warning */}
        {!isSupabaseConfigured && (
          <div style={{
            padding: '16px 20px',
            background: 'rgba(234,179,8,0.1)',
            border: '1px solid rgba(234,179,8,0.3)',
            borderRadius: '12px',
            marginBottom: '24px',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            fontSize: '0.85rem',
            color: '#EAB308',
          }}>
            <AlertTriangle size={18} />
            <div>
              <strong>Supabase not configured.</strong> Products won&apos;t be saved permanently. 
              Set up your <code>.env.local</code> with Supabase credentials to enable full functionality.
            </div>
          </div>
        )}

        {/* ============================================================
            DASHBOARD TAB
            ============================================================ */}
        {activeTab === 'dashboard' && (
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', letterSpacing: '0.04em', marginBottom: '24px' }}>
              Dashboard
            </h2>
            <div className={styles.dashboardGrid}>
              <div className={styles.statCard}>
                <p className={styles.statLabel}>Total Products</p>
                <p className={styles.statValue}>{products.length}</p>
              </div>
              <div className={styles.statCard}>
                <p className={styles.statLabel}>In Stock</p>
                <p className={styles.statValue}>{inStock}</p>
                <p className={styles.statSub}>{products.length - inStock} out of stock</p>
              </div>
              <div className={styles.statCard}>
                <p className={styles.statLabel}>Clubs</p>
                <p className={styles.statValue}>{clubs.length}</p>
              </div>
              <div className={styles.statCard}>
                <p className={styles.statLabel}>Status</p>
                <p className={styles.statValue} style={{ color: isSupabaseConfigured ? 'var(--color-success)' : '#EAB308' }}>
                  {isSupabaseConfigured ? 'Live' : 'Demo'}
                </p>
                <p className={styles.statSub}>{isSupabaseConfigured ? 'Connected to Supabase' : 'Using mock data'}</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <button
                className="btn btn-primary"
                onClick={() => setActiveTab('add')}
                id="dashboard-add-btn"
              >
                + Add New Product
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => setActiveTab('products')}
              >
                View All Products
              </button>
            </div>
          </div>
        )}

        {/* ============================================================
            PRODUCTS TAB
            ============================================================ */}
        {activeTab === 'products' && !editingProduct && (
          <div>
            <div className={styles.listHeader}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', letterSpacing: '0.04em' }}>
                Products ({products.length})
              </h2>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center', flex: 1, maxWidth: '400px' }}>
                <div style={{ position: 'relative', flex: 1 }}>
                  <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                  <input
                    type="text"
                    className={styles.searchInput}
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    style={{ paddingLeft: '36px' }}
                    id="admin-search"
                  />
                </div>
                <button className="btn btn-primary" onClick={() => setActiveTab('add')}>
                  + Add
                </button>
              </div>
            </div>

            {loading ? (
              <div className={styles.emptyState}>
                <p>Loading products...</p>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className={styles.emptyState}>
                <Package size={48} />
                <p>{searchQuery ? 'No products match your search' : 'No products yet. Add your first jersey!'}</p>
                {!searchQuery && (
                  <button className="btn btn-primary" onClick={() => setActiveTab('add')} style={{ marginTop: '16px' }}>
                    + Add Product
                  </button>
                )}
              </div>
            ) : (
              <div className={styles.productList}>
                {filteredProducts.map(product => (
                  <div key={product.id} className={styles.productRow}>
                    <div className={styles.productThumb}>
                      {product.images?.[0] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={product.images[0]} alt={product.name} />
                      ) : (
                        <Package size={24} style={{ color: 'var(--color-text-muted)' }} />
                      )}
                    </div>
                    <div className={styles.productRowInfo}>
                      <p className={styles.productRowName}>{product.name}</p>
                      <p className={styles.productRowMeta}>
                        {product.club} • {product.type} • {product.in_stock ? '✓ In Stock' : '✗ Out of Stock'}
                      </p>
                      <p className={styles.productRowPrice}>{formatPrice(product.price)}</p>
                    </div>
                    <div className={styles.productRowActions}>
                      <button
                        className={styles.actionBtn}
                        onClick={() => { setEditingProduct(product); setActiveTab('products'); }}
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </button>
                      <button
                        className={`${styles.actionBtn} ${styles.actionBtnDanger}`}
                        onClick={() => setDeleteTarget(product)}
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Edit Mode */}
        {activeTab === 'products' && editingProduct && (
          <ProductForm
            initialData={editingProduct}
            onSubmit={handleUpdateProduct}
            onCancel={() => setEditingProduct(null)}
            isEditing
          />
        )}

        {/* ============================================================
            ADD PRODUCT TAB
            ============================================================ */}
        {activeTab === 'add' && (
          <ProductForm
            onSubmit={handleAddProduct}
            onCancel={() => setActiveTab('products')}
          />
        )}

        {/* Delete Confirmation Modal */}
        {deleteTarget && (
          <div className={styles.modalOverlay} onClick={() => setDeleteTarget(null)}>
            <div className={styles.modalCard} onClick={e => e.stopPropagation()}>
              <h3 className={styles.modalTitle}>Delete Product</h3>
              <p className={styles.modalDesc}>
                Are you sure you want to delete &quot;{deleteTarget.name}&quot;? This cannot be undone.
              </p>
              <div className={styles.modalActions}>
                <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>
                  Cancel
                </button>
                <button
                  className="btn btn-primary"
                  style={{ background: 'var(--color-error)' }}
                  onClick={handleDeleteProduct}
                  id="confirm-delete-btn"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        )}

      </AdminLayout>
    </AdminAuthGate>
  );
}
