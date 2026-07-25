'use client';

import { Mail, Phone, MapPin, Send } from 'lucide-react';

const InstagramIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" x2="17.51" y1="6.5" y2="6.5" /></svg>
);
const FacebookIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /></svg>
);
import AnimatedSection from '@/components/AnimatedSection';
import styles from './page.module.css';

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <div className="container">
        <AnimatedSection>
          <div className={styles.header}>
            <p className="text-caption text-gold">Get In Touch</p>
            <h1 className="text-display">Contact Us</h1>
            <p className="text-muted" style={{ maxWidth: 500, margin: '12px auto 0' }}>
              Have a question about your order? Want to collaborate? We&apos;d love to hear from you.
            </p>
          </div>
        </AnimatedSection>

        <div className={styles.contactLayout}>
          {/* Contact Form */}
          <AnimatedSection direction="left">
            <div className={styles.formCard}>
              <h2 className={styles.formTitle}>Send a Message</h2>
              <form className={styles.form} onSubmit={e => { e.preventDefault(); alert('Message sent! (Demo)'); }}>
                <div className={styles.formRow}>
                  <div className={styles.field}>
                    <label className="input-label">Name</label>
                    <input type="text" className="input" placeholder="Your name" required id="contact-name" />
                  </div>
                  <div className={styles.field}>
                    <label className="input-label">Email</label>
                    <input type="email" className="input" placeholder="your@email.com" required id="contact-email" />
                  </div>
                </div>
                <div className={styles.field}>
                  <label className="input-label">Subject</label>
                  <input type="text" className="input" placeholder="How can we help?" id="contact-subject" />
                </div>
                <div className={styles.field}>
                  <label className="input-label">Message</label>
                  <textarea className={`input ${styles.textarea}`} placeholder="Tell us more..." rows={5} required id="contact-message" />
                </div>
                <button type="submit" className="btn btn-primary btn-lg" id="contact-submit-btn">
                  <Send size={16} /> Send Message
                </button>
              </form>
            </div>
          </AnimatedSection>

          {/* Contact Info */}
          <AnimatedSection direction="right" delay={0.2}>
            <div className={styles.infoSection}>
              <div className={styles.infoCard}>
                <h3 className={styles.infoTitle}>Contact Information</h3>
                <div className={styles.infoItems}>
                  <a href="https://wa.me/917676012912" className={styles.infoItem} target="_blank" rel="noopener noreferrer">
                    <div className={styles.infoIcon}><Phone size={20} /></div>
                    <div>
                      <p className={styles.infoLabel}>WhatsApp / Phone</p>
                      <p className={styles.infoValue}>+977 9800000000</p>
                    </div>
                  </a>
                  <a href="mailto:hamro.jerseyco@gmail.com" className={styles.infoItem}>
                    <div className={styles.infoIcon}><Mail size={20} /></div>
                    <div>
                      <p className={styles.infoLabel}>Email</p>
                      <p className={styles.infoValue}>hello@hamrojerseyco.com</p>
                    </div>
                  </a>
                  <div className={styles.infoItem}>
                    <div className={styles.infoIcon}><MapPin size={20} /></div>
                    <div>
                      <p className={styles.infoLabel}>Location</p>
                      <p className={styles.infoValue}>Hattiban, Lalitpur, Nepal</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className={styles.socialsCard}>
                <h3 className={styles.infoTitle}>Follow Us</h3>
                <div className={styles.socialLinks}>
                  {[
                    { icon: <InstagramIcon />, label: 'Instagram', href: 'https://instagram.com/hamrojerseyco' },
                    { icon: <FacebookIcon />, label: 'Facebook', href: 'https://facebook.com/hamrojerseyco' },
                    { icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.51a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.71a8.16 8.16 0 004.76 1.52v-3.4a4.85 4.85 0 01-1-.14z" /></svg>, label: 'TikTok', href: 'https://tiktok.com/@hamrojerseyco' },
                  ].map((social, i) => (
                    <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
                      {social.icon}
                      <span>{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>

              {/* Map Placeholder */}
              <div className={styles.mapCard}>
                <div className={styles.mapPlaceholder}>
                  <MapPin size={32} />
                  <p>Google Maps</p>
                  <p className="text-caption">Thamel, Kathmandu</p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
