import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import { board } from '../data/board.js'
import { useLang } from '../context/LangContext.jsx'
import './Board.css'

export default function Board() {
  const { t, tr } = useLang()

  return (
    <section id="board" className="section section--alt board">
      <div className="container">
        <SectionHeader title={t('board.title')} lead={t('board.lead')} />

        <motion.ul
          className="board__wall"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {board.map((m, i) => (
            <li key={m.id} className={`bm on-dark ${i === 0 ? 'bm--lead' : ''}`}>
              <img
                className="bm__photo"
                src={`/images/crew/${m.img}`}
                alt=""
                width="1080"
                height="1350"
                loading={i < 4 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ '--z': m.fit.z, '--tx': `${m.fit.x}%`, '--ty': `${m.fit.y}%` }}
              />
              <div className="bm__plate">
                <span className="bm__first">{m.first}</span>
                <h3 className="bm__last">{m.last}</h3>
                <p className="bm__role">{tr(m.role)}</p>
              </div>
            </li>
          ))}

          <li className="bm bm--cta">
            <p className="bm__cta-title">{t('board.ctaTitle')}</p>
            <p className="bm__cta-text">{t('board.ctaText')}</p>
            <a href="#join" className="btn btn-primary btn--sm">
              {t('nav.join')}
            </a>
          </li>
        </motion.ul>
      </div>
    </section>
  )
}
