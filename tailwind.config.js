/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: ['class'],
  theme: {
    extend: {
      colors: {
        background: 'rgb(var(--color-background) / <alpha-value>)',
        foreground: 'rgb(var(--color-foreground) / <alpha-value>)',
        muted: 'rgb(var(--color-muted) / <alpha-value>)',
        'muted-foreground': 'rgb(var(--color-muted-foreground) / <alpha-value>)',
        border: 'rgb(var(--color-border) / <alpha-value>)',
        primary: 'rgb(var(--color-primary) / <alpha-value>)',
        'primary-foreground': 'rgb(var(--color-primary-foreground) / <alpha-value>)',
        card: 'rgb(var(--color-card) / <alpha-value>)',
        accent: 'rgb(var(--color-accent) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      typography: {
        DEFAULT: {
          css: {
            maxWidth: '740px',
            fontSize: '18px',
            lineHeight: '2',
            color: 'rgb(var(--color-foreground))',
            '[class~="lead"]': {
              color: 'rgb(var(--color-foreground))',
            },
            a: {
              color: 'rgb(var(--color-primary))',
              textDecoration: 'underline',
              fontWeight: '500',
            },
            strong: {
              color: 'rgb(var(--color-foreground))',
              fontWeight: '600',
            },
            'h2, h3, h4': {
              color: 'rgb(var(--color-foreground))',
              scrollMarginTop: '100px',
            },
            code: {
              color: 'rgb(var(--color-foreground))',
              backgroundColor: 'rgb(var(--color-muted))',
              padding: '0.125rem 0.25rem',
              borderRadius: '0.25rem',
              fontSize: '0.875em',
              fontFamily: 'var(--font-geist-mono)',
            },
            'code::before': {
              content: '""',
            },
            'code::after': {
              content: '""',
            },
            pre: {
              backgroundColor: 'rgb(var(--color-muted))',
              border: '1px solid rgb(var(--color-border))',
              borderRadius: '0.5rem',
              padding: '1rem',
            },
            'pre code': {
              backgroundColor: 'transparent',
              padding: '0',
            },
            blockquote: {
              color: 'rgb(var(--color-foreground))',
              borderLeftColor: 'rgb(var(--color-border))',
            },
            hr: {
              borderColor: 'rgb(var(--color-border))',
            },
            'thead, tbody tr': {
              borderBottomColor: 'rgb(var(--color-border))',
            },
          },
        },
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};