import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useT } from '../i18n/I18nContext'

const keys = ['consort', 'sqli', 'michelin', 'capgemini']
const nums = ['01', '02', '03', '04']

export default function Experience() {
  const cardsRef = useRef([])
  const [activeIdx, setActiveIdx] = useState(0)
  const { t } = useT()

  useEffect(() => {
    const cards = cardsRef.current.filter(Boolean)
    if (!cards.length) return

    // Track intersection ratio per card so we always pick the most visible one.
    const ratios = new Array(cards.length).fill(0)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idx = Number(entry.target.dataset.idx)
          ratios[idx] = entry.isIntersecting ? entry.intersectionRatio : 0
        })
        let bestIdx = 0
        let bestRatio = -1
        ratios.forEach((r, i) => {
          if (r > bestRatio) { bestRatio = r; bestIdx = i }
        })
        if (bestRatio > 0) setActiveIdx(bestIdx)
      },
      {
        threshold: [0, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1],
        rootMargin: '-25% 0px -25% 0px',
      }
    )

    cards.forEach((c) => observer.observe(c))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="experience-section">
      <div className="section-header">
        <div className="section-label">{t('experience.label')}</div>
        <h2 className="section-title">{t('experience.title')}</h2>
      </div>

      <div className="experience-container">
        <div className="experience-visual">
          <div className="timeline-visual">
            {keys.map((k, i) => (
              <div
                key={k}
                className={`timeline-state ${i === activeIdx ? 'active' : ''}`}
              >
                <div className="timeline-year">{t(`experience.items.${k}.year`)}</div>
                <div className="timeline-role">{t(`experience.items.${k}.role`)}</div>
                <div className="timeline-org">{t(`experience.items.${k}.org`)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="experience-cards">
          {keys.map((k, i) => {
            const details = t(`experience.items.${k}.details`)
            const list = Array.isArray(details) ? details : []
            return (
              <motion.div
                key={k}
                data-idx={i}
                className={`experience-card ${i === activeIdx ? 'active' : ''}`}
                ref={(el) => (cardsRef.current[i] = el)}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              >
                <div className="experience-card-date" aria-hidden="true">
                  <div className="timeline-year">{t(`experience.items.${k}.year`)}</div>
                  <div className="experience-card-date-meta">
                    <div className="timeline-role">{t(`experience.items.${k}.role`)}</div>
                    <div className="timeline-org">{t(`experience.items.${k}.org`)}</div>
                  </div>
                </div>
                <div className="experience-num">{t('experience.experienceWord')} {nums[i]}</div>
                <div className="experience-date">{t(`experience.items.${k}.date`)}</div>
                <h3 className="experience-title">{t(`experience.items.${k}.title`)}</h3>
                <div className="experience-company">{t(`experience.items.${k}.company`)}</div>
                <ul className="experience-details">
                  {list.map((d, j) => (
                    <motion.li
                      key={j}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + j * 0.08 }}
                    >{d}</motion.li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
