import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    // Dynamic reveal delay classes used with template literals
    'reveal-delay-1',
    'reveal-delay-2',
    'reveal-delay-3',
    'reveal-delay-4',
    'reveal-delay-5',
    'reveal-delay-6',
    // Dynamic hero animation classes
    'hero-fade-up-1',
    'hero-fade-up-2',
    'hero-fade-up-3',
    'hero-fade-up-4',
    'hero-fade-right',
    // Utility classes used dynamically
    'reveal',
    'visible',
    'card-hover',
    'img-zoom-wrap',
    'btn-primary',
    'btn-secondary',
    'btn-outline',
    'animate-marquee',
    'bg-grid',
    'section',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'var(--color-primary)',
          dark: 'var(--color-primary-dark)',
          light: 'var(--color-primary-light)',
        },
        accent: {
          DEFAULT: 'var(--color-accent)',
          light: 'var(--color-accent-light)',
        },
        dark: 'var(--color-dark)',
        surface: 'var(--color-surface)',
        card: 'var(--color-card)',
        border: 'var(--color-border)',
        muted: 'var(--color-muted)',
        subtle: 'var(--color-subtle)',
        text: 'var(--color-text)',
      },
      fontFamily: {
        heading: ['var(--font-heading)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
}

export default config
