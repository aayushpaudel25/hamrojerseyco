'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { useTheme } from '@/context/ThemeContext';
import { clubs } from '@/lib/data';
import { clubThemes } from '@/lib/themes';
import AnimatedSection from '@/components/AnimatedSection';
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

export default function ClubsPage() {
  const { setTheme } = useTheme();

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <AnimatedSection>
            <p className="text-caption text-gold">Choose Your Club</p>
            <h1 className="text-hero">All Clubs</h1>
            <p className={styles.heroDesc}>
              Select your club and explore the complete collection of authentic kits.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Club Grid */}
      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            {clubs.map((club, i) => {
              const theme = clubThemes[club.slug];
              const colors = clubColors[club.slug] || { primary: '#C4A265', secondary: '#3D3425', accent: '#F5F0E8' };
              return (
                <motion.div
                  key={club.slug}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                >
                  <Link
                    href={`/clubs/${club.slug}`}
                    className={styles.clubCard}
                    onMouseEnter={() => setTheme(club.slug)}
                    id={`club-card-${club.slug}`}
                    style={{
                      background: `linear-gradient(135deg, ${theme.background} 0%, ${theme.backgroundAlt} 100%)`,
                      borderColor: theme.cardBorder,
                    }}
                  >
                    <div className={styles.cardWatermark}>{club.shortName}</div>
                    <div className={styles.cardJersey}>
                      <JerseyPlaceholder
                        primaryColor={colors.primary}
                        secondaryColor={colors.secondary}
                        accentColor={colors.accent}
                        className={styles.jersey}
                      />
                    </div>
                    <div className={styles.cardInfo}>
                      <h2 className={styles.cardName}>{club.shortName}</h2>
                      <p className={styles.cardMotto}>{club.motto}</p>
                      <div className={styles.cardMeta}>
                        <span>{club.league}</span>
                        <span>{club.kitCount} Kits</span>
                      </div>
                    </div>
                    <div className={styles.cardArrow} style={{ color: theme.accent }}>→</div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
