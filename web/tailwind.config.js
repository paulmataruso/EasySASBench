/** @type {import('tailwindcss').Config} */
const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;

// Easy* design system: the system UI stack (no web fonts), one blue accent over cool-slate
// neutrals, gently rounded shapes (6px controls, 8px cards, 12px dialogs), hairline shadows.
const sans = ['ui-sans-serif', 'system-ui', '-apple-system', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'];

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    fontFamily: {
      sans,
      // `label` keeps working for existing callers, now in the system face (no condensed web font).
      label: sans,
      mono: ['ui-monospace', 'SFMono-Regular', '"Cascadia Mono"', '"Segoe UI Mono"', 'Menlo', 'Consolas', 'monospace'],
    },
    fontSize: {
      '2xs': ['11px', { lineHeight: '15px' }],
      xs: ['12px', { lineHeight: '16px' }],
      sm: ['13px', { lineHeight: '18px' }],
      base: ['14px', { lineHeight: '20px' }],
      md: ['15px', { lineHeight: '22px' }],
      lg: ['17px', { lineHeight: '24px' }],
      xl: ['20px', { lineHeight: '28px' }],
      '2xl': ['24px', { lineHeight: '32px' }],
    },
    extend: {
      colors: {
        rail: { DEFAULT: c('rail'), 2: c('rail-2'), 3: c('rail-3'), fg: c('rail-fg'), mute: c('rail-mute'), sel: c('rail-sel') },
        ground: c('ground'),
        primary: { DEFAULT: c('primary'), hover: c('primary-hover'), fg: c('primary-fg') },
        panel: { DEFAULT: c('panel'), 2: c('panel-2'), 3: c('panel-3') },
        line: { DEFAULT: c('line'), strong: c('line-strong') },
        ink: { DEFAULT: c('ink'), 2: c('ink-2'), 3: c('ink-3') },
        sel: { DEFAULT: c('sel'), soft: c('sel-soft'), ink: c('sel-ink') },
        ok: { DEFAULT: c('ok'), soft: c('ok-soft'), ink: c('ok-ink') },
        warn: { DEFAULT: c('warn'), soft: c('warn-soft'), ink: c('warn-ink') },
        bad: { DEFAULT: c('bad'), soft: c('bad-soft'), ink: c('bad-ink') },
        info: { DEFAULT: c('info'), soft: c('info-soft'), ink: c('info-ink') },
        neutral: { soft: c('neutral-soft') },
      },
      borderRadius: { DEFAULT: '6px', sm: '4px', md: '6px', lg: '8px', xl: '12px' },
      boxShadow: {
        // Hairline at rest (cards, inputs, buttons); a real lift only for overlays.
        panel: '0 1px 2px 0 rgb(var(--shadow) / 0.05)',
        pop: '0 12px 32px -8px rgb(var(--shadow) / 0.28), 0 2px 6px rgb(var(--shadow) / 0.12)',
      },
      transitionTimingFunction: { out: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    },
  },
  plugins: [],
};
