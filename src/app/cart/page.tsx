'use client';

import Link from 'next/link';
import { Trash2, Minus, Plus, ArrowLeft, ShoppingBag, Tag } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/lib/data';
import JerseyPlaceholder from '@/components/JerseyPlaceholder';
import styles from './page.module.css';

const clubColors: Record<string, { primary: string; secondary: string; accent: string }> = {
  barcelona: { primary: '#A50044', secondary: '#004D98', accent: '#FDB827' },
  'real-madrid': { primary: '#FFFFFF', secondary: '#D4AF37', accent: '#1A1A1A' },
  psg: { primary: '#004170', secondary: '#DA291C', accent: '#FFFFFF' },
  arsenal: { primary: '#DB0007', secondary: '#FFFFFF', accent: '#D4AF37' },
  'man-united': { primary: '#DA291C', secondary: '#000000', accent: '#FBE122' },
  'man-city': { primary: '#6CABDD', secondary: '#1C2C5B', accent: '#FFFFFF' },
  retro: { primary: '#C4A265', secondary: '#3D3425', accent: '#F5F0E8' },
};

export default function CartPage() {
  const { items, subtotal, deliveryFee, tax, couponDiscount, couponCode, grandTotal, updateQuantity, removeItem, applyCoupon, removeCoupon } = useCart();
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    const success = applyCoupon(couponInput.trim());
    if (!success) {
      setCouponError('Invalid coupon code');
      setTimeout(() => setCouponError(''), 3000);
    } else {
      setCouponInput('');
      setCouponError('');
    }
  };

  if (items.length === 0) {
    return (
      <div className={styles.emptyCart}>
        <ShoppingBag size={64} className="text-muted" />
        <h1 className="text-display">Your Cart is Empty</h1>
        <p className="text-muted">Looks like you haven&apos;t added any jerseys yet.</p>
        <Link href="/clubs" className="btn btn-primary btn-lg">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <Link href="/clubs" className={styles.backLink}>
          <ArrowLeft size={16} /> Continue Shopping
        </Link>
        <h1 className="text-display" style={{ marginBottom: '48px' }}>Your Cart</h1>

        <div className={styles.cartLayout}>
          {/* Cart Items */}
          <div className={styles.itemsList}>
            {items.map(item => {
              const colors = clubColors[item.product.clubSlug] || clubColors.retro;
              return (
                <div key={`${item.product.id}-${item.size}`} className={styles.cartItem}>
                  <div className={styles.itemImage}>
                    <JerseyPlaceholder
                      primaryColor={colors.primary}
                      secondaryColor={colors.secondary}
                      accentColor={colors.accent}
                      style={{ width: '80%' }}
                    />
                  </div>
                  <div className={styles.itemInfo}>
                    <h3 className={styles.itemName}>{item.product.name}</h3>
                    <p className={styles.itemMeta}>Size: {item.size} • {item.printing}</p>
                    <p className={styles.itemPrice}>{formatPrice(item.product.price)}</p>
                  </div>
                  <div className={styles.itemActions}>
                    <div className={styles.quantityControl}>
                      <button className={styles.qtyBtn} onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}>
                        <Minus size={14} />
                      </button>
                      <span className={styles.qtyValue}>{item.quantity}</span>
                      <button className={styles.qtyBtn} onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}>
                        <Plus size={14} />
                      </button>
                    </div>
                    <p className={styles.itemTotal}>{formatPrice(item.product.price * item.quantity)}</p>
                    <button className={styles.removeBtn} onClick={() => removeItem(item.product.id, item.size)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className={styles.summary}>
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>
              
              {/* Coupon */}
              <div className={styles.couponSection}>
                {couponCode ? (
                  <div className={styles.couponApplied}>
                    <Tag size={14} />
                    <span>{couponCode} applied</span>
                    <button onClick={removeCoupon} className={styles.couponRemove}>×</button>
                  </div>
                ) : (
                  <div className={styles.couponForm}>
                    <input
                      type="text"
                      placeholder="Coupon code"
                      value={couponInput}
                      onChange={e => setCouponInput(e.target.value)}
                      className={styles.couponInput}
                      id="coupon-input"
                    />
                    <button className={styles.couponBtn} onClick={handleApplyCoupon}>Apply</button>
                  </div>
                )}
                {couponError && <p className={styles.couponError}>{couponError}</p>}
              </div>

              <div className={styles.summaryLines}>
                <div className={styles.summaryLine}>
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                {couponDiscount > 0 && (
                  <div className={`${styles.summaryLine} ${styles.discount}`}>
                    <span>Discount</span>
                    <span>-{formatPrice(couponDiscount)}</span>
                  </div>
                )}
                <div className={styles.summaryLine}>
                  <span>Delivery</span>
                  <span>{formatPrice(deliveryFee)}</span>
                </div>
                <div className={styles.summaryLine}>
                  <span>Tax (13%)</span>
                  <span>{formatPrice(tax)}</span>
                </div>
                <div className={`${styles.summaryLine} ${styles.totalLine}`}>
                  <span>Grand Total</span>
                  <span className={styles.grandTotal}>{formatPrice(grandTotal)}</span>
                </div>
              </div>

              <Link href="/checkout" className="btn btn-primary btn-lg" style={{ width: '100%' }} id="proceed-checkout-btn">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
