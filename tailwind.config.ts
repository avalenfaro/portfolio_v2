import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#5EEAD4',
        'on-primary': '#003730',
        'primary-container': '#132E3E',
        'on-primary-container': '#5EEAD4',
        surface: '#0F172A',
        'surface-container-low': '#131C31',
        'surface-container': '#1E293B',
        'surface-container-high': '#273549',
        'on-surface': '#E2E8F0',
        'on-surface-variant': '#94A3B8',
        outline: '#475569',
        'outline-variant': '#1E293B',
      },
      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '12px',
        lg: '16px',
        full: '9999px',
      },
      spacing: {
        'gutter-xs': '4px',
        'gutter-sm': '8px',
        'gutter-md': '16px',
        'gutter-lg': '24px',
        'gutter-xl': '32px',
        section: '96px',
        'page-margin': '48px',
      },
      fontFamily: {
        display: ['var(--font-inter)', 'sans-serif'],
        headline: ['var(--font-inter)', 'sans-serif'],
        title: ['var(--font-inter)', 'sans-serif'],
        body: ['var(--font-inter)', 'sans-serif'],
        label: ['var(--font-inter)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      fontSize: {
        'display-lg': ['48px', { lineHeight: '52px', letterSpacing: '-1.2px', fontWeight: '700' }],
        'display-lg-mobile': ['32px', { lineHeight: '38px', letterSpacing: '-0.8px', fontWeight: '700' }],
        'headline-md': ['20px', { lineHeight: '28px', letterSpacing: '-0.3px', fontWeight: '500' }],
        'title-md': ['16px', { lineHeight: '24px', letterSpacing: '-0.1px', fontWeight: '600' }],
        'body-md': ['16px', { lineHeight: '26px', letterSpacing: '0px', fontWeight: '400' }],
        'body-sm': ['14px', { lineHeight: '22px', letterSpacing: '0px', fontWeight: '400' }],
        'label-md': ['12px', { lineHeight: '16px', letterSpacing: '1.2px', fontWeight: '700' }],
        'label-sm': ['12px', { lineHeight: '18px', letterSpacing: '0.2px', fontWeight: '500' }],
        'mono-xs': ['12px', { lineHeight: '16px', letterSpacing: '0.6px', fontWeight: '600' }],
      },
      transitionDuration: { 'state-change': '150ms', 'arrow-nudge': '200ms' },
      transitionTimingFunction: {
        'state-change': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'arrow-nudge': 'cubic-bezier(0.2, 0, 0, 1)',
      },
    },
  },
  plugins: [],
};

export default config;
