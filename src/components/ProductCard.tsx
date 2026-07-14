'use client';

import Link from 'next/link';
import { Star } from 'lucide-react';
import { motion } from 'motion/react';
import JerseyPlaceholder from './JerseyPlaceholder';
import { formatPrice, type Product } from '@/lib/data';
import styles from './ProductCard.module.css';

// Map club slugs to jersey colors
const clubColors: Record<string, { primary: string; secondary: string; accent: string }> = {
  barcelona: { primary: '#A50044', secondary: '#004D98', accent: '#FDB827' },
  'real-madrid': { primary: '#FFFFFF', secondary: '#D4AF37', accent: '#1A1A1A' },
  psg: { primary: '#004170', secondary: '#DA291C', accent: '#FFFFFF' },
  arsenal: { primary: '#DB0007', secondary: '#FFFFFF', accent: '#D4AF37' },
  'man-united': { primary: '#DA291C', secondary: '#000000', accent: '#FBE122' },
  'man-city': { primary: '#6CABDD', secondary: '#1C2C5B', accent: '#FFFFFF' },
  retro: { primary: '#C4A265', secondary: '#3D3425', accent: '#F5F0E8' },
};

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const colors = clubColors[product.clubSlug] || clubColors.barcelona;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`/product/${product.id}`} className={styles.card} id={`product-card-${product.id}`}>
        <div className={styles.imageWrap}>
          <JerseyPlaceholder
            primaryColor={colors.primary}
            secondaryColor={colors.secondary}
            accentColor={colors.accent}
            className={styles.jersey}
          />
          {product.badge && (
            <span className={`badge ${product.badge === 'Best Seller' || product.badge === 'Limited' ? 'badge-gold' : 'badge-accent'} ${styles.badge}`}>
              {product.badge}
            </span>
          )}
        </div>
        <div className={styles.info}>
          <p className={styles.club}>{product.club}</p>
          <h3 className={styles.name}>{product.name}</h3>
          <div className={styles.ratingRow}>
            <div className="stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={12} fill={i < Math.round(product.rating) ? '#D4AF37' : 'transparent'} color={i < Math.round(product.rating) ? '#D4AF37' : 'rgba(255,255,255,0.2)'} />
              ))}
            </div>
            <span className={styles.reviewCount}>({product.reviewCount})</span>
          </div>
          <div className={styles.priceRow}>
            <span className={styles.price}>{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className={styles.originalPrice}>{formatPrice(product.originalPrice)}</span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
