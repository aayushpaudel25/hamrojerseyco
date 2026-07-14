'use client';

import { useState } from 'react';
import { Shield, Truck, Star, Award, ChevronDown, ChevronUp } from 'lucide-react';
import AnimatedSection from '@/components/AnimatedSection';
import styles from './page.module.css';

const faqs = [
  { q: 'Are the jerseys authentic?', a: 'Yes! All our jerseys are sourced from verified suppliers and are 100% authentic. We guarantee premium quality on every product we sell.' },
  { q: 'How long does delivery take?', a: 'Within Kathmandu valley: 1-2 business days. Outside valley: 3-5 business days. Remote areas may take up to 7 business days.' },
  { q: 'Can I customize my jersey?', a: 'Absolutely! We offer professional heat-press printing for player names, numbers, and league patches. Custom names are currently unavailable.' },
  { q: 'What is your return policy?', a: 'Unfortunately, We do not accept returns. An order placed once cannot be cancelled. This policy is put in place due to the personalized nature of our products.' },
  { q: 'Do you accept eSewa?', a: 'Yes, eSewa is our primary payment method.' },
  { q: 'Do you ship outside Kathmandu?', a: 'Yes, we deliver across all 7 provinces of Nepal. Shipping charges may vary based on location.' },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <AnimatedSection>
            <p className="text-caption text-gold">Our Story</p>
            <h1 className="text-hero">Hamro Jersey Co.</h1>
            <p className={styles.heroSubtitle}>Wear Your Club. Wear Your Pride.</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className={styles.storyGrid}>
            <AnimatedSection direction="left">
              <div>
                <h2 className="text-display">Our Mission</h2>
                <p className={styles.storyText}>
                  Born in the heart of Kathmandu, Hamro Jersey Co. was founded with a simple mission: to bring premium, authentic football jerseys to Nepal&apos;s passionate football community.
                </p>
                <p className={styles.storyText}>
                  We believe every fan deserves to wear their club&apos;s colors with pride — without compromising on quality or breaking the bank. From the latest Barcelona home kit to a vintage Maradona retro, we curate the finest football jerseys from around the world.
                </p>
                <p className={styles.storyText}>
                  Our name &quot;Hamro&quot; means &quot;Ours&quot; in Nepali — because this isn&apos;t just a store, it&apos;s a community. A community of football lovers who live and breathe the beautiful game.
                </p>
              </div>
            </AnimatedSection>
            <AnimatedSection direction="right" delay={0.2}>
              <div className={styles.valuesGrid}>
                {[
                  { icon: <Shield size={28} />, title: 'Authenticity', desc: 'Every jersey verified. No compromises.' },
                  { icon: <Star size={28} />, title: 'Quality', desc: 'Premium fabrics and professional printing.' },
                  { icon: <Truck size={28} />, title: 'Fast Shipping', desc: 'Nationwide delivery across Nepal.' },
                  { icon: <Award size={28} />, title: 'Trust', desc: '5,000+ happy customers and counting.' },
                ].map((item, i) => (
                  <div key={i} className={styles.valueCard}>
                    <div className={styles.valueIcon}>{item.icon}</div>
                    <h3 className={styles.valueTitle}>{item.title}</h3>
                    <p className={styles.valueDesc}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section" id="faq">
        <div className="container">
          <AnimatedSection>
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
              <p className="text-caption text-gold">Got Questions?</p>
              <h2 className="text-display">Frequently Asked Questions</h2>
            </div>
          </AnimatedSection>
          <div className={styles.faqList}>
            {faqs.map((faq, i) => (
              <AnimatedSection key={i} delay={i * 0.05}>
                <div className={styles.faqItem}>
                  <button className={styles.faqQuestion} onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                    <span>{faq.q}</span>
                    {openFaq === i ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                  {openFaq === i && (
                    <div className={styles.faqAnswer}>{faq.a}</div>
                  )}
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
