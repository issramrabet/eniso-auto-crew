import { useLang } from '../context/LangContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

export function LangToggle() {
  const { lang, setLang, t } = useLang()
  return (
    <div className="seg" role="group" aria-label={t('lang.label')}>
      {['en', 'fr'].map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  )
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const { t } = useLang()
  const toLight = theme === 'dark'
  return (
    <button
      type="button"
      className="iconbtn"
      onClick={toggleTheme}
      aria-label={toLight ? t('theme.toLight') : t('theme.toDark')}
      title={toLight ? t('theme.toLight') : t('theme.toDark')}
    >
      {toLight ? (
        // sun → "switch to light"
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        // moon → "switch to dark"
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />
        </svg>
      )}
    </button>
  )
}
