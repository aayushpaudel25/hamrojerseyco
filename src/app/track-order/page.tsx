'use client';

import { useState } from 'react';
import { Search, Package, Printer, Box, Truck, CheckCircle } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import styles from './page.module.css';

const steps = [
  { icon: <CheckCircle size={24} />, label: 'Order Confirmed', desc: 'Your order has been placed successfully', date: 'July 14, 2025 - 10:30 AM' },
  { icon: <Printer size={24} />, label: 'Printing', desc: 'Jersey is being printed with your customization', date: 'July 14, 2025 - 2:00 PM' },
  { icon: <Box size={24} />, label: 'Packed', desc: 'Your order has been packed and is ready for shipping', date: 'July 15, 2025 - 9:00 AM' },
  { icon: <Truck size={24} />, label: 'Shipped', desc: 'Your package is on its way', date: 'Pending' },
  { icon: <Package size={24} />, label: 'Delivered', desc: 'Package delivered to your address', date: 'Pending' },
];

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');
  const [tracked, setTracked] = useState(false);
  const currentStep = 2; // Mock — show up to "Packed"

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderId.trim() || phone.trim()) {
      setTracked(true);
    }
  };

  return (
    <div className={styles.page}>
      <div className="container">
        <AnimatedSection>
          <div className={styles.header}>
            <p className="text-caption text-gold">Order Tracking</p>
            <h1 className="text-display">Track Your Order</h1>
            <p className="text-muted" style={{ maxWidth: 500, margin: '12px auto 0' }}>
              Enter your Order ID or phone number to check the status of your delivery.
            </p>
          </div>
        </AnimatedSection>

        {/* Search Form */}
        <AnimatedSection delay={0.1}>
          <form className={styles.searchForm} onSubmit={handleTrack}>
            <div className={styles.searchFields}>
              <div className={styles.field}>
                <label className="input-label">Order ID</label>
                <input
                  type="text"
                  className="input"
                  placeholder="e.g. HJC-M1234ABC"
                  value={orderId}
                  onChange={e => setOrderId(e.target.value)}
                  id="track-order-id"
                />
              </div>
              <div className={styles.divider}>OR</div>
              <div className={styles.field}>
                <label className="input-label">Phone Number</label>
                <input
                  type="tel"
                  className="input"
                  placeholder="+977 98XXXXXXXX"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  id="track-phone"
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary btn-lg" id="track-submit-btn">
              <Search size={18} /> Track Order
            </button>
          </form>
        </AnimatedSection>

        {/* Timeline */}
        {tracked && (
          <AnimatedSection delay={0.2}>
            <div className={styles.result}>
              <div className={styles.resultHeader}>
                <div>
                  <p className="text-caption">Order ID</p>
                  <p className={styles.resultId}>{orderId || 'HJC-DEMO123'}</p>
                </div>
                <div className={`badge ${currentStep >= 4 ? 'badge-success' : 'badge-gold'}`}>
                  {currentStep >= 4 ? 'Delivered' : 'In Progress'}
                </div>
              </div>

              <div className={styles.timeline}>
                {steps.map((step, i) => (
                  <div key={i} className={`${styles.timelineStep} ${i <= currentStep ? styles.stepCompleted : styles.stepPending}`}>
                    <div className={styles.stepIconCol}>
                      <div className={styles.stepIcon}>{step.icon}</div>
                      {i < steps.length - 1 && <div className={styles.stepLine} />}
                    </div>
                    <div className={styles.stepContent}>
                      <h3 className={styles.stepLabel}>{step.label}</h3>
                      <p className={styles.stepDesc}>{step.desc}</p>
                      <p className={styles.stepDate}>{i <= currentStep ? step.date : step.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        )}
      </div>
    </div>
  );
}
