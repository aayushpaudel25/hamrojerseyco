'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Search, ShoppingBag, User, Menu, X } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { itemCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [mobileOpen]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/clubs', label: 'Clubs' },
    { href: '/clubs/retro', label: 'Retro' },
    { href: '/new-arrivals', label: 'New Arrivals' },
    { href: '/track-order', label: 'Track Order' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <>
      <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.navInner}`}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <Image src="/logo.svg" alt="Hamro Jersey Co." width={160} height={50} priority />
          </Link>

          {/* Desktop Nav Links */}
          <div className={styles.navLinks}>
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className={styles.navLink}>
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className={styles.navActions}>
            <button
              className={styles.iconBtn}
              onClick={() => setSearchOpen(!searchOpen)}
              aria-label="Search"
              id="nav-search-btn"
            >
              <Search size={20} />
            </button>
            <Link href="/cart" className={styles.cartBtn} id="nav-cart-btn">
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className={styles.cartCount}>{itemCount}</span>
              )}
            </Link>
            <Link href="/checkout" className={styles.iconBtn} aria-label="Account" id="nav-profile-btn">
              <User size={20} />
            </Link>
            <button
              className={`${styles.iconBtn} ${styles.mobileMenuBtn}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Menu"
              id="nav-menu-btn"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Search Overlay */}
      {searchOpen && (
        <div className={styles.searchOverlay} onClick={() => setSearchOpen(false)}>
          <div className={styles.searchContainer} onClick={e => e.stopPropagation()}>
            <div className={styles.searchHeader}>
              <Search size={24} className={styles.searchIcon} />
              <input
                type="text"
                placeholder="Search jerseys, clubs, players..."
                className={styles.searchInput}
                autoFocus
                id="search-input"
              />
              <button onClick={() => setSearchOpen(false)} className={styles.searchClose}>
                <X size={24} />
              </button>
            </div>
            <div className={styles.searchSuggestions}>
              <p className="text-caption">Popular Searches</p>
              <div className={styles.searchTags}>
                {['Barcelona Home Kit', 'Retro Collection', 'Real Madrid', 'Messi', 'Arsenal Away'].map(tag => (
                  <Link
                    key={tag}
                    href={`/clubs`}
                    className={styles.searchTag}
                    onClick={() => setSearchOpen(false)}
                  >
                    {tag}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.mobileMenuOpen : ''}`}>
        <div className={styles.mobileMenuContent}>
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
