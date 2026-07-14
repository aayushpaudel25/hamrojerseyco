'use client';

import { use, useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Star, ShoppingBag, Zap, Shield, Truck, RotateCw, Check, Minus, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { useTheme } from '@/context/ThemeContext';
import { useCart } from '@/context/CartContext';
import { getProductById, getReviewsByProduct, getProductsByClub, formatPrice, type Product } from '@/lib/data';
import JerseyPlaceholder from '@/components/JerseyPlaceholder';
import ProductCard from '@/components/ProductCard';
import AnimatedSection from '@/components/AnimatedSection';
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

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { setTheme } = useTheme();
  const { addItem } = useCart();
  
  const product = getProductById(id);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedPrinting, setSelectedPrinting] = useState('No Print');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'fabric' | 'printing'>('description');
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    if (product) {
      setTheme(product.clubSlug);
      setSelectedSize(product.sizes[1] || product.sizes[0]); // default M
    }
  }, [product, setTheme]);

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h1 className="text-display">Product Not Found</h1>
        <Link href="/clubs" className="btn btn-primary">Browse Clubs</Link>
      </div>
    );
  }

  const reviews = getReviewsByProduct(product.id);
  const related = getProductsByClub(product.clubSlug)
    .filter((p: Product) => p.id !== product.id)
    .slice(0, 4);
  const colors = clubColors[product.clubSlug] || clubColors.retro;

  const handleAddToCart = () => {
    addItem({
      product,
      quantity,
      size: selectedSize,
      printing: selectedPrinting,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className={styles.page}>
      <div className="container">
        {/* Breadcrumb */}
        <div className={styles.breadcrumb}>
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/clubs">Clubs</Link>
          <span>/</span>
          <Link href={`/clubs/${product.clubSlug}`}>{product.club}</Link>
          <span>/</span>
          <span className={styles.breadcrumbCurrent}>{product.name}</span>
        </div>

        {/* Product Layout */}
        <div className={styles.productLayout}>
          {/* Image Section */}
          <div className={styles.imageSection}>
            <motion.div
              className={styles.mainImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
            >
              <JerseyPlaceholder
                primaryColor={colors.primary}
                secondaryColor={colors.secondary}
                accentColor={colors.accent}
                className={styles.jersey}
              />
              {product.badge && (
                <span className={`badge badge-gold ${styles.imageBadge}`}>{product.badge}</span>
              )}
            </motion.div>
            {/* Thumbnails */}
            <div className={styles.thumbnails}>
              {['Front', 'Back', '360°'].map((label, i) => (
                <button key={i} className={`${styles.thumbnail} ${i === 0 ? styles.thumbnailActive : ''}`}>
                  <div className={styles.thumbContent}>
                    {i === 2 ? (
                      <RotateCw size={20} className="text-muted" />
                    ) : (
                      <JerseyPlaceholder
                        primaryColor={colors.primary}
                        secondaryColor={colors.secondary}
                        accentColor={colors.accent}
                        style={{ width: '60%' }}
                      />
                    )}
                  </div>
                  <span className={styles.thumbLabel}>{label}</span>
                </button>
              ))}
            </div>
            {/* Trust badges */}
            <div className={styles.trustBadges}>
              <div className={styles.trustBadge}>
                <Shield size={16} />
                <span>100% Authentic</span>
              </div>
              <div className={styles.trustBadge}>
                <Star size={16} />
                <span>Premium Quality</span>
              </div>
              <div className={styles.trustBadge}>
                <RotateCw size={16} />
                <span>Easy Returns</span>
              </div>
              <div className={styles.trustBadge}>
                <Truck size={16} />
                <span>Cash on Delivery</span>
              </div>
            </div>
          </div>

          {/* Info Section */}
          <div className={styles.infoSection}>
            <p className={styles.clubLabel}>{product.club} • {product.season}</p>
            <h1 className={styles.productName}>{product.name}</h1>
            
            {/* Rating */}
            <div className={styles.ratingRow}>
              <div className="stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={16} fill={i < Math.round(product.rating) ? '#D4AF37' : 'transparent'} color={i < Math.round(product.rating) ? '#D4AF37' : 'rgba(255,255,255,0.2)'} />
                ))}
              </div>
              <span className={styles.ratingText}>{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            {/* Price */}
            <div className={styles.priceSection}>
              <span className={styles.price}>{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <>
                  <span className={styles.originalPrice}>{formatPrice(product.originalPrice)}</span>
                  <span className={styles.discount}>
                    {Math.round((1 - product.price / product.originalPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Size Selector */}
            <div className={styles.optionGroup}>
              <label className="input-label">Select Size</label>
              <div className={styles.sizeGrid}>
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`${styles.sizeBtn} ${selectedSize === size ? styles.sizeBtnActive : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Printing */}
            <div className={styles.optionGroup}>
              <label className="input-label">Printing</label>
              <select
                className="select"
                value={selectedPrinting}
                onChange={e => setSelectedPrinting(e.target.value)}
                id="printing-select"
              >
                {product.printingOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            {/* Quantity */}
            <div className={styles.optionGroup}>
              <label className="input-label">Quantity</label>
              <div className={styles.quantityControl}>
                <button className={styles.qtyBtn} onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  <Minus size={16} />
                </button>
                <span className={styles.qtyValue}>{quantity}</span>
                <button className={styles.qtyBtn} onClick={() => setQuantity(quantity + 1)}>
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* Availability */}
            <div className={styles.availability}>
              <div className={`badge ${product.inStock ? 'badge-success' : 'badge-error'}`}>
                {product.inStock ? '● In Stock' : '● Out of Stock'}
              </div>
              <span className="text-body-sm text-muted">Estimated delivery: 3-5 business days</span>
            </div>

            {/* Action Buttons */}
            <div className={styles.actions}>
              <button
                className={`btn btn-primary btn-lg ${styles.addToCartBtn}`}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                id="add-to-cart-btn"
              >
                {addedToCart ? (
                  <><Check size={18} /> Added to Cart</>
                ) : (
                  <><ShoppingBag size={18} /> Add to Cart</>
                )}
              </button>
              <Link href="/checkout" className={`btn btn-accent btn-lg ${styles.buyNowBtn}`} onClick={handleAddToCart} id="buy-now-btn">
                <Zap size={18} /> Buy Now
              </Link>
            </div>

            {/* Tabs */}
            <div className={styles.tabs}>
              <div className={styles.tabHeader}>
                {(['description', 'fabric', 'printing'] as const).map(tab => (
                  <button
                    key={tab}
                    className={`${styles.tabBtn} ${activeTab === tab ? styles.tabBtnActive : ''}`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
              <div className={styles.tabContent}>
                {activeTab === 'description' && <p>{product.description}</p>}
                {activeTab === 'fabric' && <p>{product.fabric}</p>}
                {activeTab === 'printing' && (
                  <div>
                    <p>Available printing options for this jersey:</p>
                    <ul className={styles.printList}>
                      {product.printingOptions.filter(o => o !== 'No Print').map(opt => (
                        <li key={opt}>• {opt}</li>
                      ))}
                    </ul>
                    <p className={styles.printNote}>League patches and club badges available at +Rs. 200 each.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        {reviews.length > 0 && (
          <section className={styles.reviewsSection}>
            <AnimatedSection>
              <h2 className="text-title" style={{ marginBottom: '32px' }}>Customer Reviews</h2>
              <div className={styles.reviewsGrid}>
                {reviews.map(review => (
                  <div key={review.id} className={styles.reviewCard}>
                    <div className={styles.reviewHeader}>
                      <div className={styles.reviewAuthor}>
                        <div className={styles.avatar}>{review.author[0]}</div>
                        <div>
                          <p className={styles.reviewName}>{review.author}</p>
                          <p className={styles.reviewDate}>{review.date}</p>
                        </div>
                      </div>
                      {review.verified && <span className="badge badge-success">Verified</span>}
                    </div>
                    <div className="stars" style={{ margin: '8px 0' }}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star key={i} size={14} fill={i < review.rating ? '#D4AF37' : 'transparent'} color={i < review.rating ? '#D4AF37' : 'rgba(255,255,255,0.2)'} />
                      ))}
                    </div>
                    <p className={styles.reviewComment}>{review.comment}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </section>
        )}

        {/* Related Products */}
        {related.length > 0 && (
          <section className="section">
            <AnimatedSection>
              <h2 className="text-title" style={{ marginBottom: '32px' }}>You May Also Like</h2>
            </AnimatedSection>
            <div className="product-grid">
              {related.map((p: Product, i: number) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
