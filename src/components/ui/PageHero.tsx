import type { ReactNode } from 'react'

interface PageHeroProps {
  label: string
  title: ReactNode
  children?: ReactNode
  /** Optional element above the label, e.g. an IconBadge. */
  top?: ReactNode
  /** Background of the section that follows, so the wave blends into it. */
  nextBg?: string
}

/**
 * The header band for every inner page, in the same language as the homepage
 * hero: teal gradient with subtle light, soft curves and the gold wave.
 */
export default function PageHero({ label, title, children, top, nextBg = '#00323a' }: PageHeroProps): React.JSX.Element {
  return (
    <section
      className="relative overflow-hidden text-center text-e4-ivory"
      style={{
        background:
          'radial-gradient(ellipse 50% 70% at 50% 30%, rgba(16,154,160,0.45) 0%, rgba(16,154,160,0) 70%),' +
          'linear-gradient(170deg, #013538 0%, #00454b 45%, #005a60 70%, #00434a 100%)',
      }}
    >
      <svg aria-hidden="true" viewBox="0 0 1440 520" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 w-full h-full">
        <path d="M560 0 C 800 110, 1000 150, 1440 100 L1440 0 Z" fill="rgba(0,157,168,0.10)" />
        <path d="M640 0 C 860 210, 1060 260, 1440 210" fill="none" stroke="rgba(120,215,220,0.14)" strokeWidth="2" />
        <path d="M-40 420 C 200 320, 380 330, 560 440" fill="none" stroke="rgba(0,157,168,0.10)" strokeWidth="70" />
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-8 pt-32 sm:pt-36 lg:pt-40 pb-6">
        {top && <div className="flex justify-center mb-6">{top}</div>}
        <p className="section-label mb-4">{label}</p>
        <h1 className="section-title mb-6">{title}</h1>
        <div className="divider-gold mb-6" />
        {children && <div className="text-e4-ivory/85 font-body leading-relaxed text-base sm:text-lg">{children}</div>}
      </div>

      <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative block w-full h-14 sm:h-20 lg:h-24">
        <defs>
          <linearGradient id="e4-page-wave" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#c9a55c" stopOpacity="0.9" />
            <stop offset="0.45" stopColor="#ebd29a" />
            <stop offset="1" stopColor="#c9a55c" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path d="M0 38 C 300 30, 560 92, 860 82 C 1100 74, 1280 40, 1440 26 L1440 120 L0 120 Z" fill={nextBg} />
        <path d="M0 38 C 300 30, 560 92, 860 82 C 1100 74, 1280 40, 1440 26" fill="none" stroke="url(#e4-page-wave)" strokeWidth="2.5" />
      </svg>
    </section>
  )
}
