import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import { achievements } from '../data/achievements.js'
import { useLang } from '../context/LangContext.jsx'
import './Achievements.css'

// Hidden until you add an entry in src/data/achievements.js
export default function Achievements() {
  const { t, tr } = useLang()
  if (!achievements.length) return null

  return (
    <section id="achievements" className="section section--alt achievements">
      <div className="container">
        <SectionHeader title={t('achievements.title')} lead={t('achievements.lead')} />
        <motion.ul
          className="achievements__list"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          {achievements.map((a) => (
            <li key={a.id} className="achievement">
              <span className="achievement__year">{a.year}</span>
              <div>
                <h3 className="achievement__title">{tr(a.title)}</h3>
                <p className="achievement__result">{tr(a.result)}</p>
                <p className="achievement__text">{tr(a.text)}</p>
              </div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
