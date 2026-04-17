import { useState } from 'react'
import { motion } from 'framer-motion'
import { useT } from '../i18n/I18nContext'

const projectMeta = [
  {
    key: 'p1',
    num: '01',
    tags: ['Java', 'Spring Boot', 'SNMP', 'Angular'],
    img: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=900&fit=crop',
    tint: 'rgba(74, 255, 139, 0.32)',
    accent: 'rgba(74, 255, 139, 0.9)',
  },
  {
    key: 'p2',
    num: '02',
    tags: ['Spring Cloud', 'Kubernetes', 'WebSocket', 'OVH'],
    img: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=1200&h=900&fit=crop',
    tint: 'rgba(200, 169, 126, 0.32)',
    accent: 'rgba(200, 169, 126, 0.9)',
  },
  {
    key: 'p3',
    num: '03',
    tags: ['Kafka', 'PostgreSQL', 'Talend', 'ELK'],
    img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1200&h=900&fit=crop',
    tint: 'rgba(94, 173, 181, 0.32)',
    accent: 'rgba(94, 173, 181, 0.9)',
  },
  {
    key: 'p4',
    num: '04',
    tags: ['Python', 'Telegram API', 'Selenium', 'Render'],
    img: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=900&fit=crop',
    tint: 'rgba(168, 116, 142, 0.32)',
    accent: 'rgba(168, 116, 142, 0.9)',
  },
  {
    key: 'p5',
    num: '05',
    tags: ['Claude API', 'RAG', 'n8n', 'Python'],
    img: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1200&h=900&fit=crop',
    tint: 'rgba(79, 70, 229, 0.32)',
    accent: 'rgba(79, 70, 229, 0.9)',
  },
]

function bgFor(p) {
  return `linear-gradient(135deg, ${p.tint} 0%, rgba(10,10,11,0.2) 40%, rgba(10,10,11,0.95) 100%), url("${p.img}") center/cover no-repeat`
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
