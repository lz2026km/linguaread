/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#4f46e5',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#7c3aed',
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#8b5cf6',
          foreground: '#ffffff',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        /* Status colours are tuned for WCAG AA when used as a solid
           background with their matching `foreground`:
           - success #15803d on white  → 5.0:1
           - warning #f59e0b on ink    → 8.5:1
           - info    #2563eb on white  → 5.2:1
           - danger  #dc2626 on white  → 4.8:1 (destructive token) */
        success: { DEFAULT: '#15803d', foreground: '#ffffff' },
        warning: { DEFAULT: '#f59e0b', foreground: '#111827' },
        info: { DEFAULT: '#2563eb', foreground: '#ffffff' },
        /* Semantic tokens — mirror index.css, usable as bg-surface/text-text-primary */
        surface: 'var(--surface)',
        'surface-raised': 'var(--surface-raised)',
        'text-primary': 'var(--text-primary)',
        'text-secondary': 'var(--text-secondary)',
        'text-muted': 'var(--text-muted)',
        'border-subtle': 'var(--border-subtle)',
        'border-default': 'var(--border-default)',
        brand: {
          indigo: 'var(--brand-indigo)',
          violet: 'var(--brand-violet)',
          accent: 'var(--brand-accent)',
        },
      },
      /* Chinese-friendly font stacks. CJK glyphs get a comfortable fallback
         chain before the generic sans-serif so headlines never fall back to a
         serif on Windows/macOS. */
      fontFamily: {
        sans: ['Inter', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', 'system-ui', 'sans-serif'],
        zh: ['PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', 'Noto Sans SC', 'Inter', 'sans-serif'],
        display: ['Inter', 'PingFang SC', 'Microsoft YaHei', 'system-ui', 'sans-serif'],
      },
      /* Opt-in line heights tuned for CJK (slightly looser than Latin). */
      lineHeight: {
        zh: '1.75',
        'zh-relaxed': '1.9',
      },
      fontSize: {
        '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
        /* Display scale for PageHeader/hero copy. Body text keeps the
           default Tailwind scale; these are opt-in. */
        'display-sm': ['1.75rem', { lineHeight: '2.125rem', letterSpacing: '-0.02em' }],
        display: ['2.25rem', { lineHeight: '2.625rem', letterSpacing: '-0.025em' }],
        'display-lg': ['3rem', { lineHeight: '3.25rem', letterSpacing: '-0.03em' }],
      },
      maxWidth: {
        narrow: 'var(--content-narrow)',
        default: 'var(--content-default)',
        wide: 'var(--content-wide)',
      },
      /* Radius / elevation / spacing / motion / z-index all resolve to the
         CSS custom properties declared in src/index.css (single source). */
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
        control: 'var(--radius-control)',
        card: 'var(--radius-card)',
        'card-lg': 'var(--radius-card-lg)',
        chip: 'var(--radius-chip)',
      },
      /* WCAG 2.5.8 touch targets. `min-h-touch` / `min-w-touch` give icon-only
         controls and filter chips a 44px hit area without forcing every inline
         control (e.g. xs buttons in dense toolbars) to grow. */
      minHeight: {
        touch: '2.75rem',
      },
      minWidth: {
        touch: '2.75rem',
      },
      /* Brand gradients — indigo → violet → accent, plus a soft mesh used by
         hero surfaces. Mirrored in index.css so utilities and CSS agree. */
      backgroundImage: {
        'brand': 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #8b5cf6 100%)',
        'brand-soft': 'linear-gradient(135deg, #eef2ff 0%, #f5f3ff 55%, #fdf4ff 100%)',
        'brand-dark': 'linear-gradient(135deg, #312e81 0%, #4c1d95 55%, #6d28d9 100%)',
        'mesh': 'radial-gradient(at 18% 12%, rgba(139,92,246,0.28) 0px, transparent 55%), radial-gradient(at 82% 18%, rgba(79,70,229,0.24) 0px, transparent 52%), radial-gradient(at 68% 88%, rgba(236,72,153,0.14) 0px, transparent 50%)',
        'mesh-dark': 'radial-gradient(at 18% 12%, rgba(139,92,246,0.32) 0px, transparent 55%), radial-gradient(at 82% 18%, rgba(79,70,229,0.28) 0px, transparent 52%), radial-gradient(at 68% 88%, rgba(236,72,153,0.16) 0px, transparent 50%)',
      },
      boxShadow: {
        e1: 'var(--elevation-1)',
        e2: 'var(--elevation-2)',
        e3: 'var(--elevation-3)',
        e4: 'var(--elevation-4)',
        glow: '0 0 0 1px rgba(139,92,246,0.18), 0 8px 30px -8px rgba(124,58,237,0.45)',
        'glow-lg': '0 0 0 1px rgba(139,92,246,0.24), 0 18px 48px -12px rgba(124,58,237,0.55)',
        'inset-hairline': 'inset 0 1px 0 0 rgba(255,255,255,0.14)',
      },
      spacing: {
        'space-1': 'var(--space-1)',
        'space-2': 'var(--space-2)',
        'space-3': 'var(--space-3)',
        'space-4': 'var(--space-4)',
        'space-5': 'var(--space-5)',
        'space-6': 'var(--space-6)',
        'space-7': 'var(--space-7)',
        'space-8': 'var(--space-8)',
      },
      transitionDuration: {
        fast: 'var(--duration-fast)',
        base: 'var(--duration-base)',
        slow: 'var(--duration-slow)',
      },
      transitionTimingFunction: {
        standard: 'cubic-bezier(0.4, 0, 0.2, 1)',
        enter: 'cubic-bezier(0, 0, 0.2, 1)',
        exit: 'cubic-bezier(0.4, 0, 1, 1)',
      },
      zIndex: {
        base: 'var(--z-base)',
        dropdown: 'var(--z-dropdown)',
        sticky: 'var(--z-sticky)',
        fixed: 'var(--z-fixed)',
        backdrop: 'var(--z-backdrop)',
        modal: 'var(--z-modal)',
        popover: 'var(--z-popover)',
        tooltip: 'var(--z-tooltip)',
        toast: 'var(--z-toast)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
        /* fade-in-up / fade-in / slide-in-* / scale-in / shimmer / pulse-ring /
           bounce-in / wiggle / float / spin-slow keyframes live in index.css
           (single definition). Only keyframes that index.css does not own are
           declared here. */
        'heart-beat': {
          '0%': { transform: 'scale(1)' },
          '25%': { transform: 'scale(1.3)' },
          '50%': { transform: 'scale(1)' },
          '75%': { transform: 'scale(1.3)' },
          '100%': { transform: 'scale(1)' },
        },
        'toast-in': {
          '0%': { transform: 'translateX(100%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
        'toast-out': {
          '0%': { transform: 'translateX(0)', opacity: 1 },
          '100%': { transform: 'translateX(100%)', opacity: 0 },
        },
        'skeleton': {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        'typewriter': {
          '0%': { width: 0 },
          '100%': { width: '100%' },
        },
        /* Slow brand-gradient drift for hero surfaces (motion-safe only). */
        'gradient-drift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: 0.6, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.06)' },
        },
        'rise-in': {
          from: { opacity: 0, transform: 'translateY(14px) scale(0.985)' },
          to: { opacity: 1, transform: 'translateY(0) scale(1)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'fade-in-up': 'fade-in-up 0.3s ease-out',
        'fade-in': 'fade-in 0.3s ease-out',
        'slide-in-right': 'slide-in-right 0.3s ease-out',
        'slide-in-up': 'slide-in-up 0.3s ease-out',
        'slide-in-down': 'slide-in-down 0.3s ease-out',
        'scale-in': 'scale-in 0.2s ease-out',
        'shimmer': 'shimmer 2s infinite linear',
        'pulse-ring': 'pulse-ring 1.5s cubic-bezier(0.215, 0.61, 0.355, 1) infinite',
        'bounce-in': 'bounce-in 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'wiggle': 'wiggle 0.5s ease-in-out',
        'heart-beat': 'heart-beat 1s ease-in-out',
        'toast-in': 'toast-in 0.3s ease-out',
        'toast-out': 'toast-out 0.3s ease-in',
        'skeleton': 'skeleton 2s infinite linear',
        'float': 'float 3s ease-in-out infinite',
        'spin-slow': 'spin-slow 3s linear infinite',
        'gradient-drift': 'gradient-drift 12s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3.5s ease-in-out infinite',
        'rise-in': 'rise-in 0.45s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
