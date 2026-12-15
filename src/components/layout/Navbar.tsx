import { useState, useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import logo from '../../assets/brand/e4-logo.webp'

type NavItem = { label: string; to?: string; children?: { label: string; to: string }[] }

// "Events" from the approved design is not listed yet: the site has no Events
// page, and the brief asks for approval before a new route is introduced.
const navLinks: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Programs',
    children: [
      { label: 'Courses', to: '/courses' },
      { label: 'Private Lessons', to: '/coaching' },
      { label: 'Schedule', to: '/schedule' },
    ],
  },
  { label: 'Contact', to: '/contact' },
]

const linkBase =
  'relative py-2 font-body text-[17px] xl:text-[19px] font-medium tracking-wide transition-colors duration-200 ' +
  "after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-e4-gold after:content-[''] after:transition-opacity"

function UserIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#dfc080" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.75 20c.9-3.6 3.75-5.5 7.25-5.5s6.35 1.9 7.25 5.5" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const location = useLocation()

  // The full-size logo belongs to the top of the homepage hero; everywhere
  // else (and once the page scrolls) the header is compact.
  const expanded = location.pathname === '/' && !scrolled

  const openDropdown = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setActiveDropdown(label)
  }

  const scheduleClose = () => {
    closeTimer.current = setTimeout(() => setActiveDropdown(null), 200)
  }

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus whenever the route changes. Adjusting state during render
  // (instead of in an effect) avoids an extra render pass.
  const [lastLocationKey, setLastLocationKey] = useState(location.key)
  if (location.key !== lastLocationKey) {
    setLastLocationKey(location.key)
    setMenuOpen(false)
    setActiveDropdown(null)
  }

  const programsActive = ['/courses', '/coaching', '/schedule'].some((p) => location.pathname.startsWith(p))

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,box-shadow] duration-500 ${
        scrolled || menuOpen
          ? 'bg-e4-ocean/95 backdrop-blur-md shadow-lg shadow-black/25'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Main"
        className={`max-w-[1680px] mx-auto px-5 sm:px-8 lg:px-[clamp(2rem,6.5vw,6rem)] flex items-start justify-between gap-6 transition-[padding] duration-500 ${
          expanded ? 'pt-5 sm:pt-9 pb-2' : 'py-3'
        }`}
      >
        {/* Logo: the official artwork, shown once at the top of the page */}
        <Link to="/" aria-label="E4 Chess Academy, home" className="shrink-0 block">
          <img
            src={logo}
            alt="E4 Chess Academy — Think · Plan · Win"
            width={533}
            height={442}
            className={`w-auto object-contain transition-[height] duration-500 ${
              expanded ? 'h-[88px] sm:h-[112px] lg:h-[150px]' : 'h-14 sm:h-[60px]'
            }`}
          />
        </Link>

        {/* Desktop navigation */}
        <ul className={`hidden lg:flex items-center gap-[clamp(1.5rem,3vw,2.75rem)] transition-[padding] duration-500 ${expanded ? 'pt-6' : 'pt-3'}`}>
          {navLinks.map((link) =>
            link.children ? (
              <li
                key={link.label}
                className="relative"
                onMouseEnter={() => openDropdown(link.label)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={activeDropdown === link.label}
                  onClick={() => setActiveDropdown(activeDropdown === link.label ? null : link.label)}
                  className={`${linkBase} flex items-center gap-1.5 ${
                    programsActive ? 'text-e4-gold after:opacity-100' : 'text-e4-ivory hover:text-gold-300 after:opacity-0'
                  }`}
                >
                  {link.label}
                  <svg aria-hidden="true" className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeDropdown === link.label && (
                  <ul
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-56 rounded-xl bg-e4-ocean/97 backdrop-blur-md border border-e4-gold/25 shadow-xl shadow-black/30 py-2"
                    onMouseEnter={cancelClose}
                    onMouseLeave={scheduleClose}
                  >
                    {link.children.map((child) => (
                      <li key={child.to}>
                        <NavLink
                          to={child.to}
                          className={({ isActive }) =>
                            `block px-5 py-3 text-[15px] font-body transition-colors ${
                              isActive ? 'text-e4-gold bg-e4-gold/10' : 'text-e4-ivory hover:text-gold-300 hover:bg-e4-gold/5'
                            }`
                          }
                        >
                          {child.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ) : (
              <li key={link.to}>
                <NavLink
                  to={link.to!}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `${linkBase} ${isActive ? 'text-e4-gold after:opacity-100' : 'text-e4-ivory hover:text-gold-300 after:opacity-0'}`
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            )
          )}
        </ul>

        {/* Header actions */}
        <div className={`hidden lg:flex items-center gap-4 transition-[padding] duration-500 ${expanded ? 'pt-4' : 'pt-1.5'}`}>
          <Link to="/login" className="btn-outline !py-3 !px-6 !text-[17px]">
            <UserIcon />
            Sign In
          </Link>
          <Link to="/register" className="btn-primary !py-3 !px-9 !text-[17px]">
            Enroll Now
          </Link>
        </div>

        {/* Compact menu (tablet and mobile) */}
        <button
          type="button"
          className={`lg:hidden mt-1 w-12 h-12 shrink-0 rounded-full border-[1.5px] border-e4-gold flex flex-col items-center justify-center gap-1.5 ${expanded ? 'sm:mt-6' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span className={`block w-5 h-0.5 bg-e4-gold transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-5 h-0.5 bg-e4-gold transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-5 h-0.5 bg-e4-gold transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div id="mobile-menu" className="lg:hidden border-t border-e4-gold/20">
          <ul className="px-5 sm:px-8 py-4 space-y-1">
            {navLinks.map((link) =>
              link.children ? (
                <li key={link.label}>
                  <span className="block px-3 py-2 text-xs tracking-[0.25em] uppercase text-e4-gold font-body font-bold">
                    {link.label}
                  </span>
                  {link.children.map((child) => (
                    <NavLink
                      key={child.to}
                      to={child.to}
                      className={({ isActive }) =>
                        `block px-6 py-3 text-base font-body ${isActive ? 'text-e4-gold' : 'text-e4-ivory'}`
                      }
                    >
                      {child.label}
                    </NavLink>
                  ))}
                </li>
              ) : (
                <li key={link.to}>
                  <NavLink
                    to={link.to!}
                    end={link.to === '/'}
                    className={({ isActive }) =>
                      `block px-3 py-3 text-base font-body border-b border-e4-gold/10 ${isActive ? 'text-e4-gold' : 'text-e4-ivory'}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              )
            )}
            <li className="pt-4 pb-2 flex flex-col gap-3">
              <Link to="/login" className="btn-outline w-full"><UserIcon />Sign In</Link>
              <Link to="/register" className="btn-primary w-full">Enroll Now</Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
