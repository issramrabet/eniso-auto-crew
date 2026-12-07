import { socials } from '../data/socials.js'
import { InstagramIcon, FacebookIcon, WhatsAppIcon, EmailIcon } from './SocialIcons.jsx'
import { useLang } from '../context/LangContext.jsx'
import './Footer.css'

const icons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  whatsapp: WhatsAppIcon,
  email: EmailIcon,
}

const year = new Date().getFullYear()

const links = [
  { href: '#about', key: 'nav.club' },
  { href: '#projects', key: 'nav.projects' },
  { href: '#eniso', key: 'footer.eniso' },
  { href: '#board', key: 'nav.board' },
  { href: '#news', key: 'nav.news' },
  { href: '#faq', key: 'nav.faq' },
  { href: '#join', key: 'nav.join' },
  { href: '#contact', key: 'nav.contact' },
]

export default function Footer() {
  const { t } = useLang()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <img src="/images/logo.png" alt="" className="footer__logo" />
          <span>ENISo AUTO-Crew</span>
        </div>

        <nav className="footer__links" aria-label="Footer">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {t(l.key)}
            </a>
          ))}
        </nav>

        <div className="footer__socials">
          {socials.map((s) => {
            const Icon = icons[s.key]
            return (
              <a key={s.key} href={s.url} target={s.key !== 'email' ? '_blank' : undefined} rel="noopener noreferrer" aria-label={s.name}>
                <Icon />
              </a>
            )
          })}
        </div>
      </div>

      <div className="footer__legal container">
        <span>{t('footer.legal', { year })}</span>
        <span>{t('footer.address')}</span>
      </div>
    </footer>
  )
}
