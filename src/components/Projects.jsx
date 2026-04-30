import { useState } from 'react'
import { motion } from 'framer-motion'
import { useT } from '../i18n/I18nContext'

const projectMeta = [
  {
    key: 'p1',
    num: '01',
    tags: ['Java', 'Spring Boot', 'SNMP', 'Angular'],
    logo: '/logos/orange.svg',
    brand: '#FF7900',
    tint: 'rgba(255, 121, 0, 0.32)',
    accent: 'rgba(255, 121, 0, 0.9)',
  },
  {
    key: 'p2',
    num: '02',
    tags: ['Spring Cloud', 'Kubernetes', 'WebSocket', 'OVH'],
    img: '/logos/envf.jpg',
    brand: '#0E7C66',
    tint: 'rgba(14, 124, 102, 0.32)',
    accent: 'rgba(14, 124, 102, 0.9)',
  },
  {
    key: 'p3',
    num: '03',
    tags: ['Kafka', 'PostgreSQL', 'Talend', 'ELK'],
    img: '/logos/michelin.jpg',
    brand: '#27509B',
    tint: 'rgba(39, 80, 155, 0.32)',
    accent: 'rgba(39, 80, 155, 0.9)',
  },
  {
    key: 'p4',
    num: '04',
    tags: ['Python', 'FFmpeg', 'Whisper', 'TikTok API'],
    img: '/logos/tiktok-engine.jpg',
    brand: '#000000',
    tint: 'rgba(255, 0, 80, 0.28)',
    accent: 'rgba(37, 244, 238, 0.9)',
  },
  {
    key: 'p5',
    num: '05',
    tags: ['Claude API', 'RAG', 'n8n', 'Python'],
    img: '/logos/agentic.jpg',
    brand: '#4F46E5',
    tint: 'rgba(79, 70, 229, 0.32)',
    accent: 'rgba(79, 70, 229, 0.9)',
  },
]

function bgFor(p) {
  if (p.logo) {
    return `linear-gradient(135deg, ${p.tint} 0%, ${p.brand}26 40%, rgba(10,10,11,0.94) 100%), url("${p.logo}") center/45% no-repeat, ${p.brand}`
  }
  if (p.img) {
    return `linear-gradient(135deg, ${p.tint} 0%, rgba(10,10,11,0.2) 40%, rgba(10,10,11,0.95) 100%), url("${p.img}") center/cover no-repeat`
  }
  return `radial-gradient(circle at 30% 30%, ${p.tint} 0%, transparent 60%), linear-gradient(135deg, ${p.brand}40 0%, rgba(10,10,11,0.4) 50%, rgba(10,10,11,0.95) 100%)`
}

export default function Projects() {
  const { t } = useT()
  const [active, setActive] = useState(0)

  return (
    <section className="projects-section">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="section-label">{t('projects.label')}</div>
        <h2 className="section-title">{t('projects.title')}</h2>
      </motion.div>

      <div className="accordion">
        {projectMeta.map((p, i) => (
          <div
            key={p.key}
            className={`accordion-panel ${i === active ? 'active' : ''}`}
            onClick={() => setActive(i)}
            style={{ '--panel-accent': p.accent }}
          >
            <div className="panel-bg" style={{ background: bgFor(p) }}></div>
            <div className="panel-overlay"></div>
            <div className="panel-title">{t(`projects.items.${p.key}.title`)}</div>
            <div className="panel-content">
              <div className="panel-num">{t(`projects.items.${p.key}.label`)}</div>
              <h3 className="panel-h3">{t(`projects.items.${p.key}.h3`)}</h3>
              <p className="panel-desc">{t(`projects.items.${p.key}.desc`)}</p>
              <div className="panel-tags">
                {p.tags.map((tag) => (
                  <span key={tag} className="panel-tag">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
