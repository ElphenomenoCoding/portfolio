import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { useT } from '../i18n/I18nContext'
import HeroCanvas from './HeroCanvas'

function IconLinkedIn({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zm1.78 13.02H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45C23.2 24 24 23.23 24 22.28V1.72C24 .77 23.2 0 22.22 0z"/>
    </svg>
  )
}

function IconGitHub({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.82-.26.82-.57v-2.02c-3.34.73-4.04-1.41-4.04-1.41-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.23 1.83 1.23 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.65 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.38.82 1.11.82 2.24v3.32c0 .32.22.7.83.58A12 12 0 0 0 12 .3"/>
    </svg>
  )
}

export default function Hero() {
  const typewriterRef = useRef(null)
  const { t, locale } = useT()

  useEffect(() => {
    const fullText = t('hero.title')
    let charIndex = 0
    let timeout

    function type() {
      if (!typewriterRef.current) return
      if (charIndex <= fullText.length) {
        typewriterRef.current.innerHTML =
          fullText.substring(0, charIndex) + '<span class="type-cursor"></span>'
        charIndex++
        timeout = setTimeout(type, 60)
      } else {
        typewriterRef.current.innerHTML = fullText
      }
    }

    timeout = setTimeout(type, 300)
    return () => clearTimeout(timeout)
  }, [locale, t])

  return (
    <section className="hero">
      <HeroCanvas />
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="hero-label">{t('hero.label')}</div>
        <h1>{t('hero.name')}</h1>
        <div className="hero-title" ref={typewriterRef}></div>
        <div className="hero-availability">
          <span className="hero-availability-dot" />
          {t('hero.availability')}
        </div>
        <p className="hero-description">{t('hero.description')}</p>
        <div className="hero-cta">
          <a href="mailto:yac.benakmoume@gmail.com">
            <Mail size={16} strokeWidth={2.2} />
            {t('hero.ctaContact')}
          </a>
          <a
            href="https://www.linkedin.com/in/yacine-benakmoume/"
            target="_blank"
            rel="noreferrer"
            className="secondary"
          >
            <IconLinkedIn size={16} />
            {t('hero.ctaLinkedIn')}
          </a>
          <a
            href="https://github.com/ElphenomenoCoding"
            target="_blank"
            rel="noreferrer"
            className="secondary"
          >
            <IconGitHub size={16} />
            {t('hero.ctaGitHub')}
          </a>
        </div>
      </motion.div>
      <motion.div
        className="scroll-hint"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        {t('hero.scrollHint')}
      </motion.div>
    </section>
  )
}
