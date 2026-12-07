import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Divisions from './components/Divisions.jsx'
import Projects from './components/Projects.jsx'
import EnisoIntro from './components/EnisoIntro.jsx'
import Board from './components/Board.jsx'
import News from './components/News.jsx'
import Achievements from './components/Achievements.jsx'
import Faq from './components/Faq.jsx'
import Join from './components/Join.jsx'
import Contact from './components/Contact.jsx'
import Reveal from './components/Reveal.jsx'
import Footer from './components/Footer.jsx'
import { useLang } from './context/LangContext.jsx'

export default function App() {
  const { t } = useLang()
  // Shared so that clicking a division jumps to Projects already filtered.
  const [division, setDivision] = useState('all')

  return (
    <>
      <a href="#main" className="skip-link">
        {t('nav.skip')}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Divisions onPick={setDivision} />
        <Projects division={division} onDivisionChange={setDivision} />
        <EnisoIntro />
        <Board />
        <News />
        <Achievements />
        <Faq />
        <Join />
        <Contact />
        <Reveal />
      </main>
      <Footer />
    </>
  )
}
