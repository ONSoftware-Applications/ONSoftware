import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import BrandMark from './BrandMark'
import {
  APP_URL,
  BRAND_LINE,
  BUSINESS_ADDRESS,
  COMPANY_YEAR,
  CONTACT_EMAILS,
  SITE_NAME,
  TRADING_STATEMENT,
} from '../lib/site'
import { useScrollProgress, useScrollReveal } from '../lib/motion'

const NAV_LINKS = [
  { to: '/services', label: 'Studio' },
  { to: '/products', label: 'Products' },
  { to: '/services#work', label: 'Work' },
  { to: '/about', label: 'About' },
]

function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const stored = localStorage.getItem('ons-theme')
    if (stored === 'light' || stored === 'dark') return stored
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('ons-theme', theme)
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', '#070e1a')
  }, [theme])

  return (
    <button
      type="button"
      className="ons-nav__toggle"
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
        {theme === 'dark' ? (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        )}
      </svg>
    </button>
  )
}

function NavItem({ to, label, onClick }: { to: string; label: string; onClick?: () => void }) {
  const { pathname, hash } = useLocation()
  const [path, anchor] = to.split('#')
  // "Studio" and "Work" share /services: only the one matching the anchor is active.
  const active = anchor ? pathname === path && hash === `#${anchor}` : pathname === path && !(path === '/services' && hash === '#work')
  return (
    <Link to={to} onClick={onClick} className={active ? 'ons-nav__link ons-nav__link--active' : 'ons-nav__link'} aria-current={active ? 'page' : undefined}>
      {label}
    </Link>
  )
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const progress = useScrollProgress()
  const close = () => setMenuOpen(false)

  return (
    <header className="ons-nav">
      <div className="ons-container ons-nav__inner">
        <Link to="/" onClick={close} aria-label="ONSoftware home" className="ons-nav__home">
          <BrandMark />
        </Link>

        <nav aria-label="Main navigation">
          <ul className="ons-nav__links">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <NavItem to={link.to} label={link.label} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="ons-nav__actions">
          <ThemeToggle />
          <a className="ons-nav__login" href={`${APP_URL}/login`}>SellerHQ login</a>
          <Link className="ons-btn ons-btn--lime ons-btn--sm" to="/services#enquire">Start a project</Link>
          <button
            type="button"
            className="ons-nav__toggle ons-nav__menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="ons-mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="ons-nav__panel" id="ons-mobile-menu">
          {[...NAV_LINKS, { to: '/contact', label: 'Contact' }].map((link) => (
            <NavItem key={link.to} to={link.to} label={link.label} onClick={close} />
          ))}
          <div className="ons-nav__panel-actions">
            <Link className="ons-btn ons-btn--lime" to="/services#enquire" onClick={close}>Start a project</Link>
            <a className="ons-btn ons-btn--outline-light" href={`${APP_URL}/login`}>SellerHQ login</a>
          </div>
        </div>
      ) : null}

      <div className="ons-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  )
}

function Footer() {
  return (
    <footer className="ons-footer">
      <div className="ons-container">
        <div className="ons-footer__main">
          <div className="ons-footer__identity">
            <Link to="/" aria-label="ONSoftware home">
              <BrandMark />
            </Link>
            <p className="ons-footer__line">{BRAND_LINE}</p>
            <p className="ons-footer__tagline">
              Websites, online shops and software for small businesses. Built in Middlewich, Cheshire.
            </p>
          </div>

          <div>
            <p className="ons-footer__col-title">Studio</p>
            <ul className="ons-footer__links">
              <li><Link to="/services">Websites and shops</Link></li>
              <li><Link to="/services#work">Our work</Link></li>
              <li><Link to="/services#examples">Example sites</Link></li>
              <li><Link to="/services#enquire">Start a project</Link></li>
            </ul>
          </div>

          <div>
            <p className="ons-footer__col-title">Products</p>
            <ul className="ons-footer__links">
              <li><Link to="/products/sellerhq">SellerHQ</Link></li>
              <li><Link to="/products/sellerhq/pricing">SellerHQ pricing</Link></li>
              <li><Link to="/tools/profit-calculator">Profit calculator</Link></li>
              <li><Link to="/updates">Release updates</Link></li>
            </ul>
          </div>

          <div>
            <p className="ons-footer__col-title">Company</p>
            <ul className="ons-footer__links">
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/support">Help centre</Link></li>
              <li><Link to="/security">Security</Link></li>
              <li><Link to="/account">Product accounts</Link></li>
              <li><a href={`mailto:${CONTACT_EMAILS.feedback}`}>Feedback</a></li>
            </ul>
          </div>

          <div>
            <p className="ons-footer__col-title">Legal</p>
            <ul className="ons-footer__links">
              <li><Link to="/legal/privacy">Privacy</Link></li>
              <li><Link to="/legal/sellerhq-terms">SellerHQ terms</Link></li>
              <li><Link to="/legal/subscriptions-refunds">Subscriptions & refunds</Link></li>
              <li><Link to="/legal">All legal documents</Link></li>
            </ul>
          </div>
        </div>

        <div className="ons-footer__bottom">
          <span>
            © {COMPANY_YEAR} {SITE_NAME}. All rights reserved. {TRADING_STATEMENT}
            {BUSINESS_ADDRESS ? ` ${BUSINESS_ADDRESS}.` : ''}
          </span>
          <span className="ons-footer__badge">Built in the UK</span>
        </div>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  useScrollReveal()

  return (
    <>
      <a className="ons-skip" href="#main">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1}>
        <div className="ons-page-in" key={pathname}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  )
}
