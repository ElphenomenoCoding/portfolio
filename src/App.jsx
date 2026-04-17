import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import SecurityHighlight from './components/SecurityHighlight'
import AboutCV from './components/AboutCV'
import Contact from './components/Contact'
import Footer from './components/Footer'
import LanguageSwitcher from './components/LanguageSwitcher'
import ThemeToggle from './components/ThemeToggle'
import TechMarquee from './components/TechMarquee'

export default function App() {
  return (
    <>
      <div className="floating-controls">
        <ThemeToggle />
        <LanguageSwitcher />
      </div>
      <Hero />
      <Projects />
      <TechMarquee />
      <Experience />
      <Skills />
      <SecurityHighlight />
      <AboutCV />
      <Contact />
      <Footer />
    </>
  )
}
