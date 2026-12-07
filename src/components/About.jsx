import { motion } from 'framer-motion'
import { useLang } from '../context/LangContext.jsx'
import './About.css'

export default function About() {
  const { t } = useLang()
  const pillars = [
    { title: t('about.mission'), text: t('about.missionText') },
    { title: t('about.method'), text: t('about.methodText') },
    { title: t('about.community'), text: t('about.communityText') },
  ]

  return (
    <section id="about" className="section about carbon-texture">
      <div className="container about__inner">
        <motion.div
          className="about__copy"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="section-heading about__title">{t('about.title')}</h2>
          <p className="about__text">{t('about.text')}</p>

          <dl className="about__pillars">
            {pillars.map((p) => (
              <div key={p.title}>
                <dt>{p.title}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>

          <a href="#board" className="about__link">
            {t('about.link')}
          </a>
        </motion.div>

        <motion.figure
          className="about__photo"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {/* Team photo: public/images/team.jpg — replace it any time with a newer one. */}
          <img src="/images/team.jpg" alt={t('about.photoAlt')} width="1200" height="812" loading="lazy" decoding="async" />
        </motion.figure>
      </div>
    </section>
  )
}
