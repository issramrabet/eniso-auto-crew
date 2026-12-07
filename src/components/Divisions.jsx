import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import DivisionIcon from './DivisionIcon.jsx'
import { divisions } from '../data/divisions.js'
import { projects } from '../data/projects.js'
import { useLang } from '../context/LangContext.jsx'
import './Divisions.css'

export default function Divisions({ onPick }) {
  const { t, tr } = useLang()

  return (
    <section id="divisions" className="section section--alt divisions">
      <div className="container">
        <SectionHeader title={t('divisions.title')} lead={t('divisions.lead')} />

        <motion.ul
          className="divisions__list"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          {divisions.map((d) => {
            const count = projects.filter((p) => p.division === d.id).length
            return (
              <li key={d.id}>
                {/* Clicking jumps to Projects, already filtered on this division. */}
                <a href="#projects" className="division" onClick={() => onPick(d.id)}>
                  <span className="division__icon">
                    <DivisionIcon id={d.id} />
                  </span>
                  <span className="division__name">{tr(d.name)}</span>
                  <span className="division__desc">{tr(d.desc)}</span>
                  <span className="division__count">
                    {t(count === 1 ? 'divisions.count.one' : 'divisions.count.other', { n: count })}
                  </span>
                </a>
              </li>
            )
          })}
        </motion.ul>
      </div>
    </section>
  )
}
