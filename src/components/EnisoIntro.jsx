import { motion } from 'framer-motion'
import { useLang } from '../context/LangContext.jsx'
import './EnisoIntro.css'

export default function EnisoIntro() {
  const { t } = useLang()

  return (
    <section id="eniso" className="eniso on-dark">
      {/* Background photo of the school — place it at public/images/eniso.jpg */}
      <div className="eniso__bg" style={{ backgroundImage: "url('/images/eniso.jpg')" }} />
      <div className="eniso__overlay" />

      <div className="container eniso__content">
        <motion.h2
          className="section-heading eniso__title"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {t('eniso.title')}
        </motion.h2>

        <motion.p
          className="eniso__text"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {t('eniso.text')}
        </motion.p>
      </div>
    </section>
  )
}
