export const theme = {
  colors: {
    bgPrimary: '#08080A',
    bgSecondary: '#111115',
    bgCard: '#16161B',
    bgElevated: '#1E1E24',
    gold: '#D4AF37',
    goldLight: '#F2D675',
    goldDark: '#9A7B1C',
    goldMuted: 'rgba(212, 175, 55, 0.16)',
    goldBorder: 'rgba(212, 175, 55, 0.32)',
    silver: '#D6D8DC',
    silverLight: '#EEF0F3',
    silverMuted: '#9A9EA6',
    danger: '#E05A5A',
    dangerBg: 'rgba(224, 90, 90, 0.14)',
    success: '#25D366',
    successDark: '#1DA851',
    overlay: 'rgba(0, 0, 0, 0.82)',
  },
  fonts: {
    heading: "'Cinzel', Georgia, serif",
    body: "'Montserrat', -apple-system, BlinkMacSystemFont, sans-serif",
  },
  radii: {
    sm: '6px',
    md: '12px',
    lg: '18px',
    full: '9999px',
  },
  shadows: {
    card: '0 10px 30px rgba(0, 0, 0, 0.55)',
    goldGlow: '0 0 24px rgba(212, 175, 55, 0.18)',
  },
} as const;

export type AppTheme = typeof theme;
