import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from './SectionHeader.jsx'
import DivisionIcon from './DivisionIcon.jsx'
import { projects } from '../data/projects.js'
import { divisions } from '../data/divisions.js'
import { getProjectMedia } from '../data/projectMedia.js'
import { useLang } from '../context/LangContext.jsx'
import './Projects.css'

const divisionOf = (id) => divisions.find((d) => d.id === id)

// Shown while a project has no picture/video yet.
function Placeholder({ project }) {
  const { t } = useLang()
  return (
    <div className="pmedia pmedia--empty">
      <DivisionIcon id={project.division} size={44} />
      <span className="pmedia__soon">{t('projects.soon')}</span>
      {/* Only visible while you run `npm run dev` — never on the live site. */}
      {import.meta.env.DEV && (
        <code className="pmedia__hint">
          src/assets/projects/{project.slug}/cover.jpg
          <br />
          src/assets/projects/{project.slug}/demo.mp4
        </code>
      )}
    </div>
  )
}

// Card thumbnail: cover picture → first frame of the video → placeholder.
function CardMedia({ project, media }) {
  if (media.cover) {
    return <img className="pmedia pmedia__fill" src={media.cover} alt="" loading="lazy" decoding="async" />
  }
  if (media.video) {
    return (
      <video
        className="pmedia pmedia__fill"
        src={`${media.video}#t=0.1`}
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
    )
  }
  return <Placeholder project={project} />
}

// Popup media: local video → YouTube → cover picture → placeholder.
function DialogMedia({ project, media, title }) {
  const { t } = useLang()
  if (media.video) {
    return (
      <video
        className="pmedia pmedia__fill"
        src={media.video}
        poster={media.cover ?? undefined}
        controls
        playsInline
        preload="metadata"
        aria-label={`${t('projects.demo')} — ${title}`}
      />
    )
  }
  if (project.youtube) {
    return (
      <iframe
        className="pmedia pmedia__fill"
        src={`https://www.youtube-nocookie.com/embed/${project.youtube}?rel=0`}
        title={`${t('projects.demo')} — ${title}`}
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    )
  }
  if (media.cover) return <img className="pmedia pmedia__fill" src={media.cover} alt={title} />
  return <Placeholder project={project} />
}

function Tools({ tools }) {
  if (!tools?.length) return null
  return (
    <ul className="ptools">
      {tools.map((tool) => (
        <li key={tool}>{tool}</li>
      ))}
    </ul>
  )
}

export default function Projects({ division, onDivisionChange }) {
  const { t, tr } = useLang()
  const [active, setActive] = useState(null) // the project open in the popup
  const dialogRef = useRef(null)

  const visible = division === 'all' ? projects : projects.filter((p) => p.division === division)

  // Native <dialog>: gives us focus trapping, Esc to close and a backdrop for free.
  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (active && !d.open) {
      d.showModal()
      document.body.style.overflow = 'hidden'
    }
    if (!active && d.open) d.close()
    return () => {
      document.body.style.overflow = ''
    }
  }, [active])

  const activeMedia = active ? getProjectMedia(active.slug) : null
  const activeDivision = active ? divisionOf(active.division) : null

  return (
    <section id="projects" className="section projects">
      <div className="container">
        <SectionHeader title={t('projects.title')} lead={t('projects.lead')} />

        <div className="pfilter" role="group" aria-label={t('projects.filter')}>
          <button type="button" aria-pressed={division === 'all'} onClick={() => onDivisionChange('all')}>
            {t('projects.all')} <span>{projects.length}</span>
          </button>
          {divisions.map((d) => (
            <button key={d.id} type="button" aria-pressed={division === d.id} onClick={() => onDivisionChange(d.id)}>
              {tr(d.short)} <span>{projects.filter((p) => p.division === d.id).length}</span>
            </button>
          ))}
        </div>

        <ul className="pgrid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((p) => {
              const media = getProjectMedia(p.slug)
              const title = tr(p.title)
              return (
                <motion.li
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="pcard"
                >
                  <button type="button" className="pcard__btn" onClick={() => setActive(p)} aria-haspopup="dialog">
                    <span className="pcard__media">
                      <CardMedia project={p} media={media} />
                      <span className="pcard__tag">{tr(divisionOf(p.division).short)}</span>
                      {media.video && (
                        <span className="pcard__play" aria-hidden="true">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M7 4.5v15l13-7.5z" />
                          </svg>
                        </span>
                      )}
                    </span>
                    <span className="pcard__body">
                      <span className="pcard__title">{title}</span>
                      <span className="pcard__summary">{tr(p.summary)}</span>
                      <Tools tools={p.tools} />
                    </span>
                    <span className="sr-only">{t('projects.open')}</span>
                  </button>
                </motion.li>
              )
            })}

            <motion.li
              key="cta"
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pcard pcard--cta"
            >
              <p className="pcard__cta-title">{t('projects.ctaTitle')}</p>
              <p className="pcard__cta-text">{t('projects.ctaText')}</p>
              <a href="#join" className="btn btn-primary btn--sm">
                {t('nav.join')}
              </a>
            </motion.li>
          </AnimatePresence>
        </ul>
      </div>

      <dialog
        ref={dialogRef}
        className="pdialog"
        aria-labelledby="pdialog-title"
        onClose={() => setActive(null)}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
      >
        {active && (
          <div className="pdialog__panel">
            <button type="button" className="pdialog__close" onClick={() => dialogRef.current?.close()} aria-label={t('projects.close')}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" />
              </svg>
            </button>
            <div className="pdialog__media">
              <DialogMedia project={active} media={activeMedia} title={tr(active.title)} />
            </div>
            <div className="pdialog__body">
              <span className="pcard__tag pcard__tag--inline">{tr(activeDivision.short)}</span>
              <h3 id="pdialog-title" className="pdialog__title">
                {tr(active.title)}
              </h3>
              <p className="pdialog__text">{tr(active.details ?? active.summary)}</p>
              <Tools tools={active.tools} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
