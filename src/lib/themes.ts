export interface ClubTheme {
  slug: string;
  name: string;
  motto: string;
  founded: string;
  league: string;
  titles: string;
  background: string;
  backgroundAlt: string;
  secondary: string;
  accent: string;
  gold: string;
  text: string;
  textMuted: string;
  gradient: string;
  gradientSubtle: string;
  cardBg: string;
  cardBorder: string;
  heroOverlay: string;
}

export const clubThemes: Record<string, ClubTheme> = {
  barcelona: {
    slug: 'barcelona',
    name: 'FC Barcelona',
    motto: 'Més Que Un Club',
    founded: '1899',
    league: 'La Liga',
    titles: '27 League Titles',
    background: '#0A2342',
    backgroundAlt: '#0D2B4E',
    secondary: '#A50044',
    accent: '#004D98',
    gold: '#FDB827',
    text: '#FFFFFF',
    textMuted: 'rgba(255,255,255,0.6)',
    gradient: 'linear-gradient(135deg, #0A2342 0%, #004D98 50%, #A50044 100%)',
    gradientSubtle: 'linear-gradient(135deg, #0A2342 0%, #0D2B4E 100%)',
    cardBg: 'rgba(10, 35, 66, 0.6)',
    cardBorder: 'rgba(0, 77, 152, 0.3)',
    heroOverlay: 'linear-gradient(to right, #0A2342 40%, transparent 100%)',
  },
  'real-madrid': {
    slug: 'real-madrid',
    name: 'Real Madrid CF',
    motto: 'Hala Madrid Y Nada Más',
    founded: '1902',
    league: 'La Liga',
    titles: '36 League Titles',
    background: '#1A1A1A',
    backgroundAlt: '#222222',
    secondary: '#2C2C2C',
    accent: '#D4AF37',
    gold: '#D4AF37',
    text: '#FFFFFF',
    textMuted: 'rgba(255,255,255,0.6)',
    gradient: 'linear-gradient(135deg, #1A1A1A 0%, #2C2C2C 50%, #3A3A3A 100%)',
    gradientSubtle: 'linear-gradient(135deg, #1A1A1A 0%, #222222 100%)',
    cardBg: 'rgba(44, 44, 44, 0.6)',
    cardBorder: 'rgba(212, 175, 55, 0.3)',
    heroOverlay: 'linear-gradient(to right, #1A1A1A 40%, transparent 100%)',
  },
  psg: {
    slug: 'psg',
    name: 'Paris Saint-Germain',
    motto: "Ici C'est Paris",
    founded: '1970',
    league: 'Ligue 1',
    titles: '12 League Titles',
    background: '#0C1A3A',
    backgroundAlt: '#0F2046',
    secondary: '#004170',
    accent: '#DA291C',
    gold: '#D4AF37',
    text: '#FFFFFF',
    textMuted: 'rgba(255,255,255,0.6)',
    gradient: 'linear-gradient(135deg, #0C1A3A 0%, #004170 50%, #DA291C 100%)',
    gradientSubtle: 'linear-gradient(135deg, #0C1A3A 0%, #0F2046 100%)',
    cardBg: 'rgba(12, 26, 58, 0.6)',
    cardBorder: 'rgba(0, 65, 112, 0.3)',
    heroOverlay: 'linear-gradient(to right, #0C1A3A 40%, transparent 100%)',
  },
  arsenal: {
    slug: 'arsenal',
    name: 'Arsenal FC',
    motto: 'Victoria Concordia Crescit',
    founded: '1886',
    league: 'Premier League',
    titles: '13 League Titles',
    background: '#1C0A0A',
    backgroundAlt: '#2A1010',
    secondary: '#6C1D1D',
    accent: '#DB0007',
    gold: '#D4AF37',
    text: '#FFFFFF',
    textMuted: 'rgba(255,255,255,0.6)',
    gradient: 'linear-gradient(135deg, #1C0A0A 0%, #6C1D1D 50%, #DB0007 100%)',
    gradientSubtle: 'linear-gradient(135deg, #1C0A0A 0%, #2A1010 100%)',
    cardBg: 'rgba(28, 10, 10, 0.6)',
    cardBorder: 'rgba(219, 0, 7, 0.3)',
    heroOverlay: 'linear-gradient(to right, #1C0A0A 40%, transparent 100%)',
  },
  'man-united': {
    slug: 'man-united',
    name: 'Manchester United',
    motto: 'Glory Glory Man United',
    founded: '1878',
    league: 'Premier League',
    titles: '20 League Titles',
    background: '#1A0A0A',
    backgroundAlt: '#250E0E',
    secondary: '#8B0000',
    accent: '#DA291C',
    gold: '#FBE122',
    text: '#FFFFFF',
    textMuted: 'rgba(255,255,255,0.6)',
    gradient: 'linear-gradient(135deg, #1A0A0A 0%, #8B0000 50%, #DA291C 100%)',
    gradientSubtle: 'linear-gradient(135deg, #1A0A0A 0%, #250E0E 100%)',
    cardBg: 'rgba(26, 10, 10, 0.6)',
    cardBorder: 'rgba(218, 41, 28, 0.3)',
    heroOverlay: 'linear-gradient(to right, #1A0A0A 40%, transparent 100%)',
  },
  'man-city': {
    slug: 'man-city',
    name: 'Manchester City',
    motto: 'City Till I Die',
    founded: '1880',
    league: 'Premier League',
    titles: '10 League Titles',
    background: '#0A1628',
    backgroundAlt: '#0E1C32',
    secondary: '#1C2C5B',
    accent: '#6CABDD',
    gold: '#D4AF37',
    text: '#FFFFFF',
    textMuted: 'rgba(255,255,255,0.6)',
    gradient: 'linear-gradient(135deg, #0A1628 0%, #1C2C5B 50%, #6CABDD 100%)',
    gradientSubtle: 'linear-gradient(135deg, #0A1628 0%, #0E1C32 100%)',
    cardBg: 'rgba(10, 22, 40, 0.6)',
    cardBorder: 'rgba(108, 171, 221, 0.3)',
    heroOverlay: 'linear-gradient(to right, #0A1628 40%, transparent 100%)',
  },
  retro: {
    slug: 'retro',
    name: 'Retro Collection',
    motto: 'Classics Never Fade',
    founded: '',
    league: '',
    titles: '',
    background: '#1A1610',
    backgroundAlt: '#221E16',
    secondary: '#3D3425',
    accent: '#C4A265',
    gold: '#D4AF37',
    text: '#F5F0E8',
    textMuted: 'rgba(245, 240, 232, 0.6)',
    gradient: 'linear-gradient(135deg, #1A1610 0%, #3D3425 50%, #C4A265 100%)',
    gradientSubtle: 'linear-gradient(135deg, #1A1610 0%, #221E16 100%)',
    cardBg: 'rgba(26, 22, 16, 0.6)',
    cardBorder: 'rgba(196, 162, 101, 0.3)',
    heroOverlay: 'linear-gradient(to right, #1A1610 40%, transparent 100%)',
  },
};

export const defaultTheme = clubThemes.barcelona;

export function getThemeCSSVariables(theme: ClubTheme): Record<string, string> {
  return {
    '--color-bg': theme.background,
    '--color-bg-alt': theme.backgroundAlt,
    '--color-secondary': theme.secondary,
    '--color-accent': theme.accent,
    '--color-gold': theme.gold,
    '--color-text': theme.text,
    '--color-text-muted': theme.textMuted,
    '--gradient-hero': theme.gradient,
    '--gradient-subtle': theme.gradientSubtle,
    '--color-card-bg': theme.cardBg,
    '--color-card-border': theme.cardBorder,
    '--hero-overlay': theme.heroOverlay,
  };
}
