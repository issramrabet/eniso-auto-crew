import { useEffect, useState } from 'react'
import { useLang } from '../context/LangContext.jsx'
import { LangToggle, ThemeToggle } from './Toggles.jsx'
import './Navbar.css'

const links = [
  { id: 'about', key: 'nav.club' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'board', key: 'nav.board' },
  { id: 'news', key: 'nav.news' },
  { id: 'faq', key: 'nav.faq' },
  { id: 'contact', key: 'nav.contact' },
]

export default function Navbar() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the link of the section currently in the middle of the screen.
  useEffect(() => {
    const sections = links.map((l) => document.getElementById(l.id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => observer.observe(s))
    const onTop = () => window.scrollY < 200 && setActive('')
    window.addEventListener('scroll', onTop, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onTop)
    }
  }, [])

  // Close the mobile menu with Escape.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  // Over the dark hero the bar is transparent with light text (.on-dark);
  // once scrolled (or the mobile menu is open) it uses the active theme.
  const themed = scrolled || open

  return (
    <header className={`navbar ${themed ? 'is-themed' : 'on-dark'}`}>
      <div className="navbar__inner container">
        <a href="#top" className="navbar__brand" onClick={() => setOpen(false)}>
          {/* Place your transparent-background logo at public/images/logo.png */}
          <img src="/images/logo.png" alt="" className="navbar__logo" />
          <span>ENISo AUTO-Crew</span>
        </a>

        <nav className="navbar__links" aria-label={t('nav.main')}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} aria-current={active === l.id ? 'true' : undefined}>
              {t(l.key)}
            </a>
          ))}
        </nav>

        <div className="navbar__tools">
          <a href="#join" className="btn btn-primary btn--sm navbar__join">
            {t('nav.join')}
          </a>
          <LangToggle />
          <ThemeToggle />
          <button
            type="button"
            className={`navbar__toggle ${open ? 'is-open' : ''}`}
            aria-label={t('nav.menu')}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" className="navbar__panel" aria-label={t('nav.main')}>
          {links.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={() => setOpen(false)} aria-current={active === l.id ? 'true' : undefined}>
              {t(l.key)}
            </a>
          ))}
          <a href="#join" className="btn btn-primary navbar__panel-join" onClick={() => setOpen(false)}>
            {t('nav.join')}
          </a>
        </nav>
      )}
    </header>
  )
}
