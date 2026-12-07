import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import { faq } from '../data/faq.js'
import { useLang } from '../context/LangContext.jsx'
import './Faq.css'

export default function Faq() {
  const { t, tr } = useLang()
  const [openIndex, setOpenIndex] = useState(0) // first answer open by default

  return (
    <section id="faq" className="section section--alt faq">
      <div className="container faq__inner">
        <div>
          <SectionHeader title={t('faq.title')} lead={t('faq.lead')} />
          <p className="faq__more">
            {t('faq.more')} <a href="#contact">{t('faq.contact')}</a>
          </p>
        </div>

        <motion.div
          className="faq__list"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {faq.map((item, i) => {
            const open = openIndex === i
            return (
              <div key={i} className={`faqitem ${open ? 'is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    className="faqitem__q"
                    aria-expanded={open}
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpenIndex(open ? -1 : i)}
                  >
                    <span>{tr(item.q)}</span>
                    <span className="faqitem__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faqitem__a">
                  <div>
                    <p>{tr(item.a)}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
