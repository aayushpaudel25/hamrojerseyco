'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin } from 'lucide-react';

// Inline SVG icons for social platforms (removed from newer lucide-react)
const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);
const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.footerInner}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <Image src="/logo.svg" alt="Hamro Jersey Co." width={160} height={50} />
          <p className={styles.tagline}>Wear Your Club. Wear Your Pride.</p>
          <p className={styles.description}>
            Nepal&apos;s premier destination for authentic football jerseys. From the latest kits to timeless retro classics.
          </p>
          <div className={styles.socials}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="Facebook">
              <FacebookIcon />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className={styles.socialIcon} aria-label="TikTok">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.51a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.71a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.14z"/></svg>
            </a>
            <a href="mailto:hello@hamrojerseyco.com" className={styles.socialIcon} aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.linkGroup}>
          <h4 className={styles.linkGroupTitle}>Quick Links</h4>
          <Link href="/" className={styles.footerLink}>Home</Link>
          <Link href="/clubs" className={styles.footerLink}>All Clubs</Link>
          <Link href="/clubs/retro" className={styles.footerLink}>Retro Collection</Link>
          <Link href="/new-arrivals" className={styles.footerLink}>New Arrivals</Link>
          <Link href="/about" className={styles.footerLink}>About Us</Link>
        </div>

        {/* Customer Support */}
        <div className={styles.linkGroup}>
          <h4 className={styles.linkGroupTitle}>Support</h4>
          <Link href="/track-order" className={styles.footerLink}>Track Order</Link>
          <Link href="/contact" className={styles.footerLink}>Contact Us</Link>
          <Link href="/about#faq" className={styles.footerLink}>FAQs</Link>
          <Link href="/about" className={styles.footerLink}>Return Policy</Link>
          <Link href="/about" className={styles.footerLink}>Shipping Policy</Link>
        </div>

        {/* Contact Info */}
        <div className={styles.linkGroup}>
          <h4 className={styles.linkGroupTitle}>Get In Touch</h4>
          <div className={styles.contactItem}>
            <Phone size={16} />
            <span>+977 9800000000</span>
          </div>
          <div className={styles.contactItem}>
            <Mail size={16} />
            <span>hello@hamrojerseyco.com</span>
          </div>
          <div className={styles.contactItem}>
            <MapPin size={16} />
            <span>Kathmandu, Nepal</span>
          </div>
          {/* Newsletter */}
          <div className={styles.newsletter}>
            <p className={styles.newsletterLabel}>Subscribe for drops & deals</p>
            <div className={styles.newsletterForm}>
              <input type="email" placeholder="Your email" className={styles.newsletterInput} />
              <button className={styles.newsletterBtn}>→</button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottomBar}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p>© 2025 Hamro Jersey Co. All rights reserved.</p>
            <div className={styles.bottomLinks}>
              <Link href="/about">Privacy Policy</Link>
              <Link href="/about">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
