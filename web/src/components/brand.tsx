import { useId } from 'react';
import { cx } from './ui';

/**
 * The EasySASBench mark: a signal/spectrum glyph on a teal badge, in the Easy family gradient
 * (teal → blue), with a green "live transmit" dot. Circular badge like EasyRMM / EasyManager.
 * Full colour, so it ignores currentColor. Gradient ids come from useId: several copies
 * (sidebar, mobile menu, sign-in) can be mounted at once, and a shared id would resolve wrong.
 */
export function LogoMark({ className }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const aqua = `es-aqua-${uid}`;
  const ring = `es-ring-${uid}`;
  const green = `es-green-${uid}`;
  return (
    <svg viewBox="0 0 256 256" className={cx('shrink-0', className)} role="img" aria-label="EasySASBench">
      <defs>
        <linearGradient id={aqua} x1="72" y1="72" x2="188" y2="190" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#35f2ed" />
          <stop offset=".5" stopColor="#36c6f2" />
          <stop offset="1" stopColor="#5b93ff" />
        </linearGradient>
        <linearGradient id={green} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b4ff43" />
          <stop offset="1" stopColor="#00c985" />
        </linearGradient>
        <linearGradient id={ring} x1="40" y1="40" x2="216" y2="216" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#2f7589" />
          <stop offset="1" stopColor="#153f53" />
        </linearGradient>
      </defs>
      <circle cx="128" cy="128" r="112" fill="#0e2a39" stroke={`url(#${ring})`} strokeWidth="12" />
      {/* spectrum envelope: ascending/descending signal bars */}
      <g fill={`url(#${aqua})`}>
        <rect x="72" y="148" width="16" height="40" rx="7" />
        <rect x="98" y="118" width="16" height="70" rx="7" />
        <rect x="124" y="92" width="16" height="96" rx="7" />
        <rect x="150" y="118" width="16" height="70" rx="7" />
        <rect x="176" y="148" width="16" height="40" rx="7" />
      </g>
      {/* live transmit dot over the peak */}
      <circle cx="132" cy="72" r="12" fill={`url(#${green})`} />
    </svg>
  );
}

/**
 * The EasySASBench wordmark text, Easy-family style: italic, heavy, with "Easy" in the foreground
 * colour and the product in the teal→blue gradient. onDark for the navy sidebar / sign-in hero.
 */
export function BrandName({ onDark = false, className }: { onDark?: boolean; className?: string }) {
  return (
    <span className={cx('whitespace-nowrap font-extrabold italic tracking-[-0.02em]', className)} aria-label="EasySASBench">
      <span aria-hidden className={onDark ? 'text-white' : 'text-ink'}>Easy</span>
      <span aria-hidden className="bg-[linear-gradient(92deg,#35f2ed_0%,#36c6f2_45%,#5b93ff_100%)] bg-clip-text text-transparent">SASBench</span>
    </span>
  );
}
