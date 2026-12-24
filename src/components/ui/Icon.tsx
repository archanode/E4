import type { ReactNode } from 'react'

/*
 * The E4 icon set: elegant gold outline icons (24px grid, 1.6px stroke, round
 * joins). Replaces the emoji and Unicode chess glyphs used before the redesign.
 */
const paths: Record<string, ReactNode> = {
  pawn: (
    <>
      <circle cx="12" cy="6.25" r="2.5" />
      <path d="M9.5 10.25h5c-.25 3 .75 5.4 2.5 7.5H7c1.75-2.1 2.75-4.5 2.5-7.5z" />
      <path d="M5.75 17.75h12.5v3H5.75z" />
    </>
  ),
  knight: (
    <>
      <path d="M7.75 17.75c.1-2.7 1.4-4.6 3.5-6.4l-2.6.6-1.9-2.2 4.4-5.15c3-.6 5.9 1.4 6.8 5.1.6 2.6.3 5.6-.45 8.05z" />
      <path d="M12.9 7.6h.01" />
      <path d="M5.75 17.75h12.5v3H5.75z" />
    </>
  ),
  queen: (
    <>
      <path d="M7.75 14 5.5 6.75l3.75 3L12 5l2.75 4.75 3.75-3L16.25 14zM7.75 14h8.5l1 3.75h-10.5z" />
      <path d="M5.75 17.75h12.5v3H5.75z" />
    </>
  ),
  king: (
    <>
      <path d="M12 2.5v3.75M10.25 4.25h3.5M12 7.5c-2.2 0-4.25.85-5 2.35L8.5 14h7l1.5-4.15c-.75-1.5-2.8-2.35-5-2.35zM8.5 14h7l1.25 3.75H7.25z" />
      <path d="M5.75 17.75h12.5v3H5.75z" />
    </>
  ),
  trophy: (
    <path d="M7.75 4.75h8.5v4.5a4.25 4.25 0 0 1-8.5 0zM7.75 6.25h-3v1a3 3 0 0 0 3 3M16.25 6.25h3v1a3 3 0 0 1-3 3M12 13.5v3M8.75 16.5h6.5v3h-6.5z" />
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.25" />
      <circle cx="12" cy="12" r="4.75" />
      <circle cx="12" cy="12" r="1.25" />
    </>
  ),
  laptop: <path d="M5 6.25h14v9.5H5zM2.75 18.75h18.5M9.5 15.75l-.75 3M14.5 15.75l.75 3" />,
  chart: <path d="M3.75 20.25h16.5M5.75 14.75h3v5.5h-3zM10.5 10.5h3v9.75h-3zM15.25 5.75h3v14.5h-3z" />,
  book: <path d="M12 6.75c-1.75-1.25-4-2-7.25-2v13c3.25 0 5.5.75 7.25 2 1.75-1.25 4-2 7.25-2v-13c-3.25 0-5.5.75-7.25 2zM12 6.75v12.5" />,
  trend: <path d="M3.75 16.25l5-5 3.5 3.5 7.5-7.5M14.75 7.25h5v5" />,
  calendar: <path d="M3.75 5.25h16.5v15H3.75zM3.75 9.75h16.5M8 3.25v4M16 3.25v4M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" />,
  puzzle: <path d="M5.5 8h3.5a1.75 1.75 0 1 1 3.5 0h3.5v3.5a1.75 1.75 0 1 1 0 3.5v3.5h-3.5a1.75 1.75 0 1 0-3.5 0H5.5z" />,
  mortarboard: <path d="M12 5.25 2.75 9.5 12 13.75l9.25-4.25zM6.75 11.5v4.25c1.5 1.3 3.25 2 5.25 2s3.75-.7 5.25-2V11.5M21.25 9.5v5" />,
  community: (
    <>
      <circle cx="12" cy="7.5" r="2.25" />
      <circle cx="5.75" cy="9.75" r="1.75" />
      <circle cx="18.25" cy="9.75" r="1.75" />
      <path d="M7.75 19.25v-1.5c0-2.35 1.9-4.25 4.25-4.25s4.25 1.9 4.25 4.25v1.5M2.75 18.25v-.75c0-1.65 1.35-3 3-3h.75M21.25 18.25v-.75c0-1.65-1.35-3-3-3h-.75" />
    </>
  ),
  phone: <path d="M6.25 3.75h3l1.5 4-2 1.5a10.5 10.5 0 0 0 6 6l1.5-2 4 1.5v3a1.5 1.5 0 0 1-1.5 1.5A15.5 15.5 0 0 1 4.75 5.25a1.5 1.5 0 0 1 1.5-1.5z" />,
  mail: <path d="M3.75 5.75h16.5v12.5H3.75zM4.25 6.5 12 12.75l7.75-6.25" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.25" />
      <path d="M12 7.25V12l3 2" />
    </>
  ),
  lock: <path d="M5.25 10.75h13.5v9.5H5.25zM8.25 10.75V7.5a3.75 3.75 0 0 1 7.5 0v3.25" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  pin: (
    <>
      <path d="M12 21c-3.75-4.25-6.25-7.4-6.25-10.75a6.25 6.25 0 0 1 12.5 0C18.25 13.6 15.75 16.75 12 21z" />
      <circle cx="12" cy="10.25" r="2.25" />
    </>
  ),
  check: <path d="M5.25 12.5l4.25 4.25 9.25-9.5" />,
  arrowRight: <path d="M4.75 12h14.5M13.25 6l6 6-6 6" />,
  arrowLeft: <path d="M19.25 12H4.75M10.75 6l-6 6 6 6" />,
  user: (
    <>
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.75 20c.9-3.6 3.75-5.5 7.25-5.5s6.35 1.9 7.25 5.5" />
    </>
  ),
  facebook: <path d="M15.25 3.75h-2.5c-2 0-3.25 1.4-3.25 3.6v2.4H7.25v3.25H9.5v7.25h3.25V13h2.5l.5-3.25h-3V7.6c0-.55.35-.85.9-.85h1.6z" />,
  instagram: (
    <>
      <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="4.5" />
      <circle cx="12" cy="12" r="3.75" />
      <path d="M16.9 7.1h.01" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3.75" y="3.75" width="16.5" height="16.5" rx="2" />
      <path d="M8 10.75V16.5M8 7.6h.01M11.5 16.5v-5.75M11.5 13c0-1.5 1.1-2.5 2.5-2.5s2.5 1 2.5 2.5v3.5" />
    </>
  ),
}

export type IconName = keyof typeof paths

interface IconProps {
  name: IconName
  className?: string
  strokeWidth?: number
}

export function Icon({ name, className = 'w-6 h-6', strokeWidth = 1.6 }: IconProps): React.JSX.Element {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {paths[name]}
    </svg>
  )
}

/** A gold outline icon inside a thin gold ring, used on cards and lists. */
export function IconBadge({ name, size = 'md' }: { name: IconName; size?: 'sm' | 'md' | 'lg' }): React.JSX.Element {
  const ring = size === 'lg' ? 'w-20 h-20' : size === 'sm' ? 'w-10 h-10' : 'w-14 h-14'
  const icon = size === 'lg' ? 'w-10 h-10' : size === 'sm' ? 'w-5 h-5' : 'w-7 h-7'
  return (
    <span className={`${ring} shrink-0 inline-flex items-center justify-center rounded-full border border-e4-gold/60 bg-e4-ocean/40 text-e4-gold shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]`}>
      <Icon name={name} className={icon} />
    </span>
  )
}

/** Small gold diamond used as a list bullet (replaces the old ✦ glyph). */
export function Diamond({ className = 'mt-2' }: { className?: string }): React.JSX.Element {
  return <span aria-hidden="true" className={`${className} w-1.5 h-1.5 shrink-0 rotate-45 bg-e4-gold`} />
}

/** Filled champagne star for ratings. */
export function Star(): React.JSX.Element {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="w-4 h-4 fill-e4-gold">
      <path d="M10 1.8l2.45 5.2 5.7.7-4.2 3.9 1.1 5.6L10 14.4l-5.05 2.8 1.1-5.6-4.2-3.9 5.7-.7z" />
    </svg>
  )
}
