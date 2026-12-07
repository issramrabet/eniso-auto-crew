import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Particles from './Particles.jsx'
import { InstagramIcon, FacebookIcon, WhatsAppIcon, EmailIcon } from './SocialIcons.jsx'
import { socials } from '../data/socials.js'
import { useLang } from '../context/LangContext.jsx'
import './Contact.css'

const icons = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  whatsapp: WhatsAppIcon,
  email: EmailIcon,
}

// 150px-wide cards, overlapping fan — tune per breakpoint if you add more/fewer socials
const fanPositions = [
  { rotate: -18, x: -195, y: 30 },
  { rotate: -6, x: -65, y: 0 },
  { rotate: 6, x: 65, y: 0 },
  { rotate: 18, x: 195, y: 30 },
]

export default function Contact() {
  const { t } = useLang()
  const [hoveredId, setHoveredId] = useState(null)
  return (
    <section id="contact" className="contact">
      <Particles />

      <div className="container contact__inner">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="contact__fan"
        >
          {socials.map((s, i) => {
            const pos = fanPositions[i]
            const isHovered = hoveredId === s.name
            const Icon = icons[s.key]
            return (
              <motion.a
                key={s.name}
                href={s.url}
                target={s.key !== 'email' ? '_blank' : undefined}
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredId(s.name)}
                onMouseLeave={() => setHoveredId(null)}
                initial={{ x: pos.x, y: pos.y, rotate: pos.rotate }}
                animate={{
                  x: isHovered ? pos.x * 1.07 : pos.x,
                  y: isHovered ? pos.y - 45 : pos.y,
                  rotate: isHovered ? pos.rotate * 0.25 : pos.rotate,
                  scale: isHovered ? 1.08 : 1,
                }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="contact__card"
                style={{
                  background: s.bg,
                  borderColor: s.border,
                  zIndex: isHovered ? 30 : i,
                  boxShadow: isHovered ? `0 30px 70px ${s.border}` : '0 10px 36px rgba(0,0,0,0.5)',
                }}
              >
                <Icon />
                <span className="contact__card-name">{s.name}</span>
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="contact__card-label"
                    >
                      {s.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.a>
            )
          })}
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="section-heading contact__title"
        >
          {t('contact.titleA')} <span className="contact__title-accent">{t('contact.titleB')}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="contact__blurb"
        >
          {t('contact.blurb')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="contact__location"
        >
          {t('contact.location')}
        </motion.div>
      </div>
    </section>
  )
}
