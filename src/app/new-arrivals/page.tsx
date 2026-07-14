'use client';

import { getNewArrivals } from '@/lib/data';
import AnimatedSection from '@/components/AnimatedSection';
import ProductCard from '@/components/ProductCard';

export default function NewArrivalsPage() {
  const products = getNewArrivals();

  return (
    <div style={{ paddingTop: '80px' }}>
      <section style={{ padding: '80px 0 40px', textAlign: 'center' }}>
        <div className="container">
          <AnimatedSection>
            <p className="text-caption text-gold">Fresh Drops</p>
            <h1 className="text-hero">New Arrivals</h1>
            <p className="text-muted" style={{ maxWidth: 500, margin: '12px auto 0', fontSize: '1.1rem' }}>
              The latest kits from the world&apos;s biggest clubs. Be the first to wear the new season.
            </p>
          </AnimatedSection>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="product-grid">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
