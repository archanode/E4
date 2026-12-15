import { Link } from 'react-router-dom'
import heroKnight from '../../assets/brand/hero-knight.webp'

/* Gold outline icons for the four academy benefits (48px grid, 2.2px stroke). */
function IconMortarboard() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="w-11 h-11 lg:w-14 lg:h-14 shrink-0" fill="none" stroke="#dfc080" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 10 3 19l21 9 21-9z" />
      <path d="M11 22.5v9c3.5 3 8 4.5 13 4.5s9.5-1.5 13-4.5v-9" />
      <path d="M45 19v10" />
      <circle cx="45" cy="31.5" r="1.8" />
    </svg>
  )
}

function IconLevels() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="w-11 h-11 lg:w-14 lg:h-14 shrink-0" fill="none" stroke="#dfc080" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M24 7 5 16l19 9 19-9z" />
      <path d="M5 24l19 9 19-9" />
      <path d="M5 32l19 9 19-9" />
    </svg>
  )
}

function IconBrain() {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className="w-11 h-11 lg:w-14 lg:h-14 shrink-0" fill="none" stroke="#dfc080" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 8.5c-3-2.2-7.5-1.2-9 2.3-3.4.1-5.8 3.4-4.8 6.6-3 1.6-3.8 5.6-1.5 8.1-1.6 3 .2 6.8 3.5 7.4.4 3.4 4 5.6 7.2 4.4 1.6 2.4 4.6 2.9 6.6 1.2z" />
      <path d="M26 8.5c3-2.2 7.5-1.2 9 2.3 3.4.1 5.8 3.4 4.8 6.6 3 1.6 3.8 5.6 1.5 8.1 1.6 3-.2 6.8-3.5 7.4-.4 3.4-4 5.6-7.2 4.4-1.6 2.4-4.6 2.9-6.6 1.2z" />
      <path d="M24 8.5v31M14 17c2.5 0 4 1.5 4 4M34 17c-2.5 0-4 1.5-4 4M13 28c2.5-.5 4.5.5 5.5 3M35 28c-2.5-.5-4.5.5-5.5 3" />
    </svg>
  )
}

function IconCommunity() {
  return (
    <svg aria-hidden="true" viewBox="0 0 52 48" className="w-12 h-11 lg:w-[60px] lg:h-14 shrink-0" fill="none" stroke="#dfc080" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="26" cy="15" r="6" />
      <circle cx="12" cy="19" r="4.5" />
      <circle cx="40" cy="19" r="4.5" />
      <path d="M15 38v-3c0-6 5-10 11-10s11 4 11 10v3z" />
      <path d="M4 36v-2c0-4.5 3.5-7.5 8-7.5 1.5 0 3 .3 4 1M48 36v-2c0-4.5-3.5-7.5-8-7.5-1.5 0-3 .3-4 1" />
    </svg>
  )
}

const benefits = [
  { icon: <IconMortarboard />, line1: 'FIDE Licensed', line2: 'Chess Instructor' },
  { icon: <IconLevels />, line1: '4 Program', line2: 'Levels' },
  { icon: <IconBrain />, line1: 'Improving', line2: 'Cognitive Abilities' },
  { icon: <IconCommunity />, line1: 'Fun & Engaging', line2: 'Lessons' },
]

const sceneMask =
  'linear-gradient(to right, transparent 0%, #000 14%), linear-gradient(to bottom, transparent 0%, #000 10%, #000 70%, transparent 98%)'

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden text-e4-ivory"
      style={{
        background:
          'radial-gradient(ellipse 42% 52% at 64% 40%, rgba(16,154,160,0.55) 0%, rgba(16,154,160,0) 70%),' +
          'radial-gradient(ellipse 60% 70% at 20% 60%, rgba(0,91,99,0.55) 0%, rgba(0,91,99,0) 70%),' +
          'linear-gradient(165deg, #013538 0%, #00454b 38%, #005a60 62%, #00434a 82%, #00383f 100%)',
      }}
    >
      {/* Soft teal curves */}
      <svg aria-hidden="true" viewBox="0 0 1440 840" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 w-full h-full">
        <path d="M520 0 C 760 120, 980 180, 1440 120 L1440 0 Z" fill="rgba(0,157,168,0.10)" />
        <path d="M600 0 C 820 260, 1040 330, 1440 260" fill="none" stroke="rgba(120,215,220,0.16)" strokeWidth="2" />
        <path d="M-40 520 C 180 420, 360 430, 520 560 C 640 660, 760 700, 900 700" fill="none" stroke="rgba(0,157,168,0.10)" strokeWidth="90" />
      </svg>

      {/* The signature knight composition (an image layer; all text stays HTML) */}
      <img
        src={heroKnight}
        width={951}
        height={600}
        fetchPriority="high"
        decoding="async"
        alt="The E4 signature knight wearing gold sunglasses on a reflective chessboard, with a golden king, a golden pawn and black pieces"
        className="hidden lg:block absolute right-0 top-[140px] w-[57%] max-w-[980px] h-auto"
        style={{ WebkitMaskImage: sceneMask, maskImage: sceneMask, WebkitMaskComposite: 'source-in', maskComposite: 'intersect' }}
      />

      <div className="relative z-10 max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-[clamp(2rem,6.5vw,6rem)] pt-[132px] sm:pt-[170px] lg:pt-[205px]">
        <div className="lg:w-[46%] lg:pl-[2.5%]">
          <p className="font-body font-medium text-e4-gold tracking-[0.34em] text-[15px] sm:text-[18px] lg:text-[clamp(17px,1.6vw,23px)] mb-3 lg:mb-4">
            WELCOME TO
          </p>
          <h1
            id="hero-title"
            className="font-serif font-bold leading-[0.96] tracking-[-0.01em] text-e4-ivory text-[52px] sm:text-[68px] lg:text-[clamp(56px,5.9vw,90px)] [text-shadow:0_2px_18px_rgba(0,0,0,0.18)]"
          >
            <span className="gold-gradient [font-variant-numeric:lining-nums]">E4</span> Chess
            <br />
            Academy
          </h1>

          <div className="flex items-center gap-3 lg:gap-[18px] mt-5 lg:mt-7 lg:-ml-[6%]">
            <span aria-hidden="true" className="hidden lg:block flex-1 max-w-[90px] h-[1.5px] bg-gradient-to-r from-transparent to-e4-gold" />
            <p className="flex items-center gap-3 lg:gap-4 whitespace-nowrap font-body font-medium tracking-[0.28em] text-[15px] sm:text-[17px] lg:text-[clamp(16px,1.6vw,22px)]">
              THINK <span aria-hidden="true" className="w-1.5 h-1.5 lg:w-[7px] lg:h-[7px] rounded-full bg-e4-gold" /> PLAN{' '}
              <span aria-hidden="true" className="w-1.5 h-1.5 lg:w-[7px] lg:h-[7px] rounded-full bg-e4-gold" /> WIN
            </p>
            <span aria-hidden="true" className="flex-1 max-w-[90px] h-[1.5px] bg-gradient-to-r from-e4-gold to-transparent" />
          </div>

          <p className="mt-5 lg:mt-7 max-w-[520px] font-body italic leading-[1.4] text-[18px] sm:text-[20px] lg:text-[clamp(18px,1.75vw,25px)]">
            Professional chess education for children and adults. From first moves to competitive excellence.
          </p>

          <div className="mt-7 lg:mt-9 flex flex-col sm:flex-row gap-3.5 sm:gap-5">
            <Link to="/courses" className="btn-primary !text-[18px] lg:!text-[17px] xl:!text-[20px] !h-14 lg:!h-[60px] !px-9 lg:!px-6 xl:!px-9">
              Explore Programs
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.75 12h14.5M13.25 6l6 6-6 6" />
              </svg>
            </Link>
            <Link to="/coaching" className="btn-outline !text-[18px] lg:!text-[17px] xl:!text-[20px] !h-14 lg:!h-[60px] !px-9 lg:!px-6 xl:!px-9">
              <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#dfc080" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3.75" y="5.25" width="16.5" height="15" rx="2" />
                <path d="M3.75 9.75h16.5M8 3.25v4M16 3.25v4M8 13h.01M12 13h.01M16 13h.01M8 16.5h.01M12 16.5h.01" />
              </svg>
              Book a Lesson
            </Link>
          </div>
        </div>
      </div>

      {/* Tablet and mobile: the composition sits below the message, cropped, never squashed */}
      <img
        src={heroKnight}
        width={951}
        height={600}
        decoding="async"
        alt=""
        aria-hidden="true"
        className="lg:hidden relative block w-full h-[320px] sm:h-[440px] mt-6 object-cover object-[38%_50%]"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 12%, #000 82%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, transparent 0%, #000 12%, #000 82%, transparent 100%)',
        }}
      />

      {/* The four academy benefits */}
      <ul
        aria-label="Why E4 Chess Academy"
        className="relative z-10 mx-5 sm:mx-8 lg:mx-auto mt-2 lg:mt-12 lg:max-w-[1160px] lg:px-8 grid grid-cols-2 gap-x-4 gap-y-6 lg:flex lg:justify-between lg:items-center"
      >
        {benefits.map((b, i) => (
          <li key={b.line1} className="flex items-center gap-3 lg:gap-[18px] lg:contents">
            {i > 0 && (
              <span
                aria-hidden="true"
                className="hidden lg:block w-px self-stretch my-1.5 bg-gradient-to-b from-transparent via-e4-gold to-transparent"
              />
            )}
            <span className="flex items-center gap-3 lg:gap-[18px] font-body text-[15px] sm:text-[16px] lg:text-[19px] leading-[1.3]">
              {b.icon}
              <span>
                {b.line1}
                <br className="hidden lg:block" />
                <span className="lg:hidden"> </span>
                {b.line2}
              </span>
            </span>
          </li>
        ))}
      </ul>

      {/* Restrained gold wave along the lower edge */}
      <svg aria-hidden="true" viewBox="0 0 1440 120" preserveAspectRatio="none" className="relative z-[1] block w-full h-20 lg:h-[110px] mt-4 lg:mt-2">
        <defs>
          <linearGradient id="e4-hero-wave" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#c9a55c" stopOpacity="0.9" />
            <stop offset="0.45" stopColor="#ebd29a" />
            <stop offset="1" stopColor="#c9a55c" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <path d="M0 38 C 300 30, 560 92, 860 82 C 1100 74, 1280 40, 1440 26 L1440 120 L0 120 Z" fill="#00323a" />
        <path d="M0 38 C 300 30, 560 92, 860 82 C 1100 74, 1280 40, 1440 26" fill="none" stroke="url(#e4-hero-wave)" strokeWidth="3" />
      </svg>
    </section>
  )
}
