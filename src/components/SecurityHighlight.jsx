import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Bug, ExternalLink } from 'lucide-react'
import { useT } from '../i18n/I18nContext'

gsap.registerPlugin(ScrollTrigger)

const statsMeta = [
  { key: 'interventions', value: '12', suffix: '+' },
  { key: 'rewarded',      value: '6',  suffix: '' },
  { key: 'earnings',      value: '15', suffix: 'k+' },
  { key: 'critical',      value: '2',  suffix: '' },
]

export default function SecurityHighlight() {
  const odoRefs = useRef([])
  const { t } = useT()

  useEffect(() => {
    const triggers = []

    odoRefs.current.forEach((odo, idx) => {
      if (!odo) return
      const val = statsMeta[idx].value
      const suffix = statsMeta[idx].suffix
      const digits = val.split('')
      odo.innerHTML = ''

      digits.forEach(() => {
        const digit = document.createElement('div')
        digit.className = 'odo-digit'
        const strip = document.createElement('div')
        strip.className = 'odo-strip'
        for (let i = 0; i <= 9; i++) {
          const s = document.createElement('span')
          s.textContent = i
          strip.appendChild(s)
        }
        digit.appendChild(strip)
        odo.appendChild(digit)
      })

      if (suffix) {
        const s = document.createElement('span')
        s.className = 'stat-suffix'
        s.textContent = suffix
        odo.appendChild(s)
      }

      const trigger = ScrollTrigger.create({
        trigger: odo,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          const strips = odo.querySelectorAll('.odo-strip')
          strips.forEach((strip, i) => {
            const target = parseInt(digits[i])
            const h = strip.children[0].offsetHeight
            strip.style.transform = 'translateY(-' + target * h + 'px)'
            strip.style.transitionDelay = i * 0.12 + 's'
          })
        },
      })
      triggers.push(trigger)
    })

    return () => triggers.forEach((tr) => tr.kill())
  }, [])

  return (
    <section className="security-section">
      <div className="section-header">
        <div className="section-label">{t('security.tag')}</div>
        <h2 className="section-title">{t('security.heading')}</h2>
      </div>

      <div className="security-highlight">
        <h3>{t('security.title')}</h3>
        <p>{t('security.description')}</p>

        <div className="security-stats">
          {statsMeta.map((stat, i) => (
            <div key={stat.key} className="security-stat">
              <div
                className="security-stat-num"
                ref={(el) => (odoRefs.current[i] = el)}
              ></div>
              <div className="security-stat-label">{t(`security.stats.${stat.key}`)}</div>
            </div>
          ))}
        </div>

        <a
          href="https://github.com/search?q=repo%3Amoodle%2Fmoodle+MDL-69093&type=commits"
          target="_blank"
          rel="noreferrer"
          className="cve-card"
        >
          <div className="cve-card-head">
            <span className="cve-card-icon"><Bug size={16} strokeWidth={2.2} /></span>
            <div className="cve-card-meta">
              <div className="cve-card-label">{t('security.cve.label')}</div>
              <div className="cve-card-id">{t('security.cve.id')}</div>
            </div>
            <span className="cve-card-ext"><ExternalLink size={14} strokeWidth={2} /></span>
          </div>
          <div className="cve-card-title">{t('security.cve.title')}</div>
          <p className="cve-card-desc">{t('security.cve.description')}</p>
          <div className="cve-card-cta">{t('security.cve.linkText')} →</div>
        </a>
      </div>
    </section>
  )
}
