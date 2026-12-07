import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import { news } from '../data/news.js'
import { socials } from '../data/socials.js'
import { useLang } from '../context/LangContext.jsx'
import './News.css'

const instagram = socials.find((s) => s.key === 'instagram')
const facebook = socials.find((s) => s.key === 'facebook')

export default function News() {
  const { t, tr, formatDate } = useLang()

  return (
    <section id="news" className="section news">
      <div className="container">
        <SectionHeader title={t('news.title')} lead={t('news.lead')} />

        <motion.div
          className="news__grid"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="news__list">
            {news.map((n) => (
              <article key={n.id} className="newsitem">
                {/* Calendar-style date block */}
                <time className="newsitem__date" dateTime={n.date}>
                  <span className="newsitem__day">{formatDate(n.date, { day: 'numeric' })}</span>
                  <span className="newsitem__month">{formatDate(n.date, { month: 'short' })}</span>
                  <span className="newsitem__year">{formatDate(n.date, { year: 'numeric' })}</span>
                </time>
                <div className="newsitem__body">
                  <span className="newsitem__tag">{tr(n.tag)}</span>
                  <h3 className="newsitem__title">{tr(n.title)}</h3>
                  <p className="newsitem__text">{tr(n.text)}</p>
                  {n.link && (
                    <a className="btn btn-outline btn--sm" href={n.link.url} target="_blank" rel="noopener noreferrer">
                      {tr(n.link.label)}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <aside className="newsfollow">
            <h3 className="newsfollow__title">{t('news.followTitle')}</h3>
            <p className="newsfollow__text">{t('news.followText')}</p>
            <div className="newsfollow__actions">
              <a className="btn btn-primary btn--sm" href={instagram.url} target="_blank" rel="noopener noreferrer">
                {t('news.followInstagram')}
              </a>
              <a className="btn btn-outline btn--sm" href={facebook.url} target="_blank" rel="noopener noreferrer">
                {t('news.followFacebook')}
              </a>
            </div>
          </aside>
        </motion.div>
      </div>
    </section>
  )
}
