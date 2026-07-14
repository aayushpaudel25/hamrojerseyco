'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Shield, Truck, Star, ChevronRight } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { clubThemes } from '@/lib/themes';
import { getFeaturedProducts, getRetroProducts, clubs, formatPrice } from '@/lib/data';
import AnimatedSection from '@/components/AnimatedSection';
import ProductCard from '@/components/ProductCard';
import JerseyPlaceholder from '@/components/JerseyPlaceholder';
import styles from './page.module.css';

const clubColors: Record<string, { primary: string; secondary: string; accent: string }> = {
  barcelona: { primary: '#A50044', secondary: '#004D98', accent: '#FDB827' },
  'real-madrid': { primary: '#FFFFFF', secondary: '#D4AF37', accent: '#1A1A1A' },
  psg: { primary: '#004170', secondary: '#DA291C', accent: '#FFFFFF' },
  arsenal: { primary: '#DB0007', secondary: '#FFFFFF', accent: '#D4AF37' },
  'man-united': { primary: '#DA291C', secondary: '#000000', accent: '#FBE122' },
  'man-city': { primary: '#6CABDD', secondary: '#1C2C5B', accent: '#FFFFFF' },
};

export default function HomePage() {
  const { setTheme, themeSlug } = useTheme();
  const [activeClub, setActiveClub] = useState(0);
  const featured = getFeaturedProducts();
  const retro = getRetroProducts();
  const currentClub = clubs[activeClub];
  const currentTheme = clubThemes[currentClub.slug];

  // Auto-rotate hero club every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveClub(prev => (prev + 1) % clubs.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // Sync theme with active club
  useEffect(() => {
    setTheme(currentClub.slug);
  }, [currentClub.slug, setTheme]);

  const handleClubSelect = (index: number) => {
    setActiveClub(index);
    setTheme(clubs[index].slug);
  };

  return (
    <div className={styles.page}>
      {/* ================================================================
          HERO SECTION — Full screen split layout
          ================================================================ */}
      <section className={styles.hero}>
        <div className={styles.heroOverlay} />
        <div className={styles.heroWatermark}>
          {currentClub.shortName}
        </div>
        <div className={`container ${styles.heroContent}`}>
          <div className={styles.heroLeft}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentClub.slug}
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ duration: 0.5 }}
              >
                <p className={styles.heroLabel}>2024/25 COLLECTION</p>
                <h1 className={styles.heroTitle}>{currentClub.shortName}</h1>
                <p className={styles.heroMotto}>{currentClub.motto}</p>
                <p className={styles.heroDescription}>{currentClub.description}</p>
                <div className={styles.heroStats}>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>{currentClub.founded}</span>
                    <span className={styles.statLabel}>Founded</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>{currentClub.titles.split(',')[0]}</span>
                    <span className={styles.statLabel}>Titles</span>
                  </div>
                  <div className={styles.stat}>
                    <span className={styles.statValue}>{currentClub.kitCount}+</span>
                    <span className={styles.statLabel}>Kits Available</span>
                  </div>
                </div>
                <div className={styles.heroCtas}>
                  <Link href={`/clubs/${currentClub.slug}`} className="btn btn-primary btn-lg" id="hero-shop-btn">
                    Shop Now <ArrowRight size={18} />
                  </Link>
                  <Link href="/clubs" className="btn btn-secondary btn-lg" id="hero-explore-btn">
                    Explore All Clubs
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className={styles.heroRight}>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentClub.slug}
                className={styles.jerseyFloat}
                initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8, rotate: 10 }}
                transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
              >
                <JerseyPlaceholder
                  primaryColor={clubColors[currentClub.slug]?.primary}
                  secondaryColor={clubColors[currentClub.slug]?.secondary}
                  accentColor={clubColors[currentClub.slug]?.accent}
                  className={styles.heroJersey}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Club Selector Pills */}
        <div className={styles.clubSelector}>
          <div className={styles.clubPills}>
            {clubs.map((club, i) => (
              <button
                key={club.slug}
                className={`${styles.clubPill} ${i === activeClub ? styles.clubPillActive : ''}`}
                onClick={() => handleClubSelect(i)}
                id={`club-pill-${club.slug}`}
                style={{
                  borderColor: i === activeClub ? clubThemes[club.slug].accent : 'transparent',
                }}
              >
                <span className={styles.clubPillDot} style={{ background: clubThemes[club.slug].accent }} />
                <span>{club.shortName}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          FEATURED COLLECTIONS
          ================================================================ */}
      <section className={`section ${styles.featured}`}>
        <div className="container">
          <AnimatedSection>
            <div className={styles.sectionHeader}>
              <div>
                <p className="text-caption text-gold">Curated Selection</p>
                <h2 className="text-display">Best Sellers</h2>
              </div>
              <Link href="/clubs" className="btn btn-secondary" id="view-all-btn">
                View All <ChevronRight size={16} />
              </Link>
            </div>
          </AnimatedSection>
          <div className="product-grid">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          RETRO COLLECTION BANNER
          ================================================================ */}
      <section className={styles.retroBanner}>
        <div className={`container ${styles.retroContent}`}>
          <AnimatedSection direction="left">
            <div className={styles.retroLeft}>
              <p className="text-caption" style={{ color: '#C4A265' }}>Timeless Classics</p>
              <h2 className={styles.retroTitle}>Classics Never Fade</h2>
              <p className={styles.retroDescription}>
                Relive the golden eras of football with our premium retro collection. 
                From Maradona&apos;s Argentina to AC Milan&apos;s glory days.
              </p>
              <Link
                href="/clubs/retro"
                className="btn btn-primary btn-lg"
                onClick={() => setTheme('retro')}
                id="retro-shop-btn"
              >
                Shop Retro <ArrowRight size={18} />
              </Link>
            </div>
          </AnimatedSection>
          <AnimatedSection direction="right" delay={0.2}>
            <div className={styles.retroCards}>
              {retro.slice(0, 3).map((product, i) => (
                <Link
                  key={product.id}
                  href={`/product/${product.id}`}
                  className={styles.retroCard}
                  style={{ animationDelay: `${i * 0.2}s` }}
                >
                  <JerseyPlaceholder
                    primaryColor="#C4A265"
                    secondaryColor="#3D3425"
                    accentColor="#F5F0E8"
                    className={styles.retroJersey}
                  />
                  <div className={styles.retroCardInfo}>
                    <p className={styles.retroCardName}>{product.name}</p>
                    <p className={styles.retroCardPrice}>{formatPrice(product.price)}</p>
                  </div>
                </Link>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ================================================================
          WHY HAMRO JERSEY CO.
          ================================================================ */}
      <section className="section">
        <div className="container">
          <AnimatedSection>
            <div className={styles.sectionHeader} style={{ justifyContent: 'center', textAlign: 'center' }}>
              <div>
                <p className="text-caption text-gold">The Hamro Promise</p>
                <h2 className="text-display">Why Choose Us</h2>
              </div>
            </div>
          </AnimatedSection>
          <div className={styles.whyGrid}>
            {[
              { icon: <Shield size={32} />, title: '100% Authentic', desc: 'Every jersey is sourced from verified suppliers. Premium quality guaranteed or your money back.' },
              { icon: <Truck size={32} />, title: 'Nationwide Delivery', desc: 'Fast shipping across all 7 provinces of Nepal. Kathmandu same-day delivery available.' },
              { icon: <Star size={32} />, title: 'Premium Printing', desc: 'Professional heat-press printing for player names, numbers, and league patches.' },
              { icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>, title: 'eSewa Payment', desc: 'Pay securely with eSewa, Nepal\'s leading digital wallet. Cash on delivery also available.' },
            ].map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.1}>
                <div className={styles.whyCard}>
                  <div className={styles.whyIcon}>{item.icon}</div>
                  <h3 className={styles.whyTitle}>{item.title}</h3>
                  <p className={styles.whyDesc}>{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          NEWSLETTER CTA
          ================================================================ */}
      <section className={styles.newsletterSection}>
        <div className="container">
          <AnimatedSection>
            <div className={styles.newsletterCard}>
              <h2 className={styles.newsletterTitle}>Stay In The Game</h2>
              <p className={styles.newsletterDesc}>
                Get early access to new drops, exclusive deals, and restock alerts.
              </p>
              <div className={styles.newsletterForm}>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className={styles.newsletterInput}
                  id="home-newsletter-input"
                />
                <button className="btn btn-primary" id="home-newsletter-btn">
                  Subscribe <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
