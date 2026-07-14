'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CreditCard, Banknote, Check, Lock } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice, provinces, districts } from '@/lib/data';
import styles from './page.module.css';

export default function CheckoutPage() {
  const { items, subtotal, deliveryFee, tax, couponDiscount, grandTotal, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<'esewa' | 'cod'>('esewa');
  const [province, setProvince] = useState('');
  const [district, setDistrict] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const id = 'HJC-' + Date.now().toString(36).toUpperCase();
    setOrderId(id);

    if (paymentMethod === 'esewa') {
      // eSewa placeholder — in production, this would redirect to eSewa gateway
      // The form would POST to https://rc-epay.esewa.com.np/api/epay/main/v2/form
      // with HMAC-SHA256 signed payload
      console.log('eSewa Payment Initiated', {
        amount: grandTotal,
        tax_amount: tax,
        total_amount: grandTotal,
        transaction_uuid: id,
        product_code: 'HAMROJERSEYCO',
        product_service_charge: 0,
        product_delivery_charge: deliveryFee,
        success_url: `${window.location.origin}/track-order?id=${id}`,
        failure_url: `${window.location.origin}/checkout`,
        signed_field_names: 'total_amount,transaction_uuid,product_code',
      });
    }

    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className={styles.success}>
        <div className={styles.successIcon}>
          <Check size={48} />
        </div>
        <h1 className="text-display">Order Placed!</h1>
        <p className={styles.orderId}>Order ID: <strong>{orderId}</strong></p>
        <p className="text-muted" style={{ maxWidth: 400, textAlign: 'center' }}>
          {paymentMethod === 'esewa'
            ? 'You will be redirected to eSewa to complete payment. In this demo, the order is placed directly.'
            : 'Your order has been confirmed. Pay on delivery.'}
        </p>
        <div className={styles.successActions}>
          <Link href={`/track-order`} className="btn btn-primary btn-lg">Track Order</Link>
          <Link href="/" className="btn btn-secondary btn-lg">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <h1 className="text-display">No items to checkout</h1>
        <Link href="/clubs" className="btn btn-primary btn-lg">Shop Now</Link>
      </div>
    );
  }

  const availableDistricts = province ? (districts[province] || []) : [];

  return (
    <div className={styles.page}>
      <div className="container">
        <Link href="/cart" className={styles.backLink}>
          <ArrowLeft size={16} /> Back to Cart
        </Link>
        <h1 className="text-display" style={{ marginBottom: '48px' }}>Checkout</h1>

        <form className={styles.checkoutLayout} onSubmit={handlePlaceOrder}>
          {/* Left — Form */}
          <div className={styles.formSection}>
            {/* Shipping */}
            <div className={styles.formGroup}>
              <h2 className={styles.formGroupTitle}>
                <span className={styles.stepNum}>1</span>
                Shipping Details
              </h2>
              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label className="input-label">Full Name *</label>
                  <input type="text" className="input" placeholder="Your full name" required id="checkout-name" />
                </div>
                <div className={styles.field}>
                  <label className="input-label">Phone Number *</label>
                  <input type="tel" className="input" placeholder="+977 98XXXXXXXX" required id="checkout-phone" />
                </div>
                <div className={styles.field}>
                  <label className="input-label">Province *</label>
                  <select className="select" value={province} onChange={e => { setProvince(e.target.value); setDistrict(''); }} required id="checkout-province">
                    <option value="">Select Province</option>
                    {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className="input-label">District *</label>
                  <select className="select" value={district} onChange={e => setDistrict(e.target.value)} required disabled={!province} id="checkout-district">
                    <option value="">Select District</option>
                    {availableDistricts.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div className={styles.field}>
                  <label className="input-label">City / Area *</label>
                  <input type="text" className="input" placeholder="e.g. Thamel, Kathmandu" required id="checkout-city" />
                </div>
                <div className={styles.field}>
                  <label className="input-label">Postal Code</label>
                  <input type="text" className="input" placeholder="e.g. 44600" id="checkout-postal" />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className={styles.formGroup}>
              <h2 className={styles.formGroupTitle}>
                <span className={styles.stepNum}>2</span>
                Payment Method
              </h2>
              <div className={styles.paymentOptions}>
                <label className={`${styles.paymentOption} ${paymentMethod === 'esewa' ? styles.paymentActive : ''}`}>
                  <input type="radio" name="payment" value="esewa" checked={paymentMethod === 'esewa'} onChange={() => setPaymentMethod('esewa')} />
                  <div className={styles.paymentContent}>
                    <div className={styles.paymentIcon}>
                      <CreditCard size={24} />
                    </div>
                    <div>
                      <p className={styles.paymentName}>eSewa</p>
                      <p className={styles.paymentDesc}>Pay via eSewa digital wallet</p>
                    </div>
                    <div className={styles.esewaLogo}>e<span>Sewa</span></div>
                  </div>
                </label>
                <label className={`${styles.paymentOption} ${paymentMethod === 'cod' ? styles.paymentActive : ''}`}>
                  <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <div className={styles.paymentContent}>
                    <div className={styles.paymentIcon}>
                      <Banknote size={24} />
                    </div>
                    <div>
                      <p className={styles.paymentName}>Cash on Delivery</p>
                      <p className={styles.paymentDesc}>Pay when you receive</p>
                    </div>
                  </div>
                </label>
              </div>
              {paymentMethod === 'esewa' && (
                <div className={styles.esewaNote}>
                  <Lock size={14} />
                  <span>You&apos;ll be redirected to eSewa to complete your payment securely.</span>
                </div>
              )}
            </div>
          </div>

          {/* Right — Summary */}
          <div className={styles.summarySection}>
            <div className={styles.summaryCard}>
              <h2 className={styles.summaryTitle}>Order Summary</h2>
              <div className={styles.summaryItems}>
                {items.map(item => (
                  <div key={`${item.product.id}-${item.size}`} className={styles.summaryItem}>
                    <div>
                      <p className={styles.summaryItemName}>{item.product.name}</p>
                      <p className={styles.summaryItemMeta}>{item.size} × {item.quantity}</p>
                    </div>
                    <p>{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                ))}
              </div>
              <div className={styles.summaryLines}>
                <div className={styles.summaryLine}><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
                {couponDiscount > 0 && <div className={`${styles.summaryLine} ${styles.discountLine}`}><span>Discount</span><span>-{formatPrice(couponDiscount)}</span></div>}
                <div className={styles.summaryLine}><span>Shipping</span><span>{formatPrice(deliveryFee)}</span></div>
                <div className={styles.summaryLine}><span>Tax (13%)</span><span>{formatPrice(tax)}</span></div>
                <div className={`${styles.summaryLine} ${styles.totalLine}`}>
                  <span>Total</span>
                  <span className={styles.totalAmount}>{formatPrice(grandTotal)}</span>
                </div>
              </div>
              <button type="submit" className={`btn btn-lg ${styles.placeOrderBtn}`} id="place-order-btn">
                {paymentMethod === 'esewa' ? 'Pay with eSewa' : 'Place Order'}
              </button>
              <p className={styles.secureNote}>
                <Lock size={12} /> Your information is encrypted and secure
              </p>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
