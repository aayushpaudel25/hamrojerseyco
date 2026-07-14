'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { getClubBySlug, getProductsByClub, type Product } from '@/lib/data';
import AnimatedSection from '@/components/AnimatedSection';
import ProductCard from '@/components/ProductCard';
import styles from './page.module.css';

type KitType = 'all' | 'home' | 'away' | 'third' | 'goalkeeper' | 'retro';

export default function ClubPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { setTheme } = useTheme();
  const [filter, setFilter] = useState<KitType>('all');
  
  const club = getClubBySlug(slug);
  const allProducts = getProductsByClub(slug);

  useEffect(() => {
    setTheme(slug);
  }, [slug, setTheme]);

  if (!club) {
    return (
      <div className={styles.notFound}>
        <h1 className="text-display">Club Not Found</h1>
        <Link href="/clubs" className="btn btn-primary">Back to Clubs</Link>
      </div>
    );
  }

  const filteredProducts = filter === 'all' 
    ? allProducts 
    : allProducts.filter((p: Product) => p.type === filter);

  const kitTypes: { value: KitType; label: string }[] = [
    { value: 'all', label: 'All Kits' },
    { value: 'home', label: 'Home' },
    { value: 'away', label: 'Away' },
    { value: 'third', label: 'Third' },
    { value: 'goalkeeper', label: 'Goalkeeper' },
    ...(slug === 'retro' ? [] : [{ value: 'retro' as KitType, label: 'Retro' }]),
  ];

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroWatermark}>{club.shortName}</div>
        <div className="container">
          <AnimatedSection>
            <Link href="/clubs" className={styles.backLink}>
              <ArrowLeft size={16} /> All Clubs
            </Link>
            <p className="text-caption text-gold">{club.league} • EST. {club.founded}</p>
            <h1 className="text-hero">{club.shortName}</h1>
            <p className={styles.motto}>{club.motto}</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Club History */}
      <section className={styles.historySection}>
        <div className="container">
          <AnimatedSection>
            <div className={styles.historyGrid}>
              <div>
                <h2 className="text-title" style={{ marginBottom: '16px' }}>Club Heritage</h2>
                <p className={styles.historyText}>{club.history}</p>
              </div>
              <div className={styles.historyStats}>
                <div className={styles.historyStat}>
                  <span className={styles.historyStatValue}>{club.founded}</span>
                  <span className={styles.historyStatLabel}>Founded</span>
                </div>
                <div className={styles.historyStat}>
                  <span className={styles.historyStatValue}>{club.stadium}</span>
                  <span className={styles.historyStatLabel}>Stadium</span>
                </div>
                <div className={styles.historyStat}>
                  <span className={styles.historyStatValue}>{club.manager}</span>
                  <span className={styles.historyStatLabel}>Manager</span>
                </div>
                <div className={styles.historyStat}>
                  <span className={styles.historyStatValue}>{club.titles}</span>
                  <span className={styles.historyStatLabel}>Honours</span>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Available Kits */}
      <section className="section">
        <div className="container">
          <AnimatedSection>
            <h2 className="text-display" style={{ marginBottom: '24px' }}>Available Kits</h2>
            <div className={styles.filters}>
              {kitTypes.map(kt => (
                <button
                  key={kt.value}
                  className={`${styles.filterBtn} ${filter === kt.value ? styles.filterActive : ''}`}
                  onClick={() => setFilter(kt.value)}
                >
                  {kt.label}
                </button>
              ))}
            </div>
          </AnimatedSection>
          
          {filteredProducts.length > 0 ? (
            <div className="product-grid">
              {filteredProducts.map((product: Product, i: number) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          ) : (
            <div className={styles.empty}>
              <p className="text-muted">No kits available for this filter.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
