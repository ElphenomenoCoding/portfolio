import { useRef } from 'react'
import { motion } from 'framer-motion'
import { useT } from '../i18n/I18nContext'

const skillCategories = [
  { key: 'backend',    items: ['Java', 'Spring Boot', 'Spring Cloud', 'Microservices', 'Event-Driven', 'REST / GraphQL', 'Node.js', 'Python', 'FastAPI', 'WebSocket'] },
  { key: 'frontend',   items: ['Angular', 'React / Next.js', 'TypeScript', 'RxJS / NgRx', 'Tailwind CSS', 'Firebase'] },
  { key: 'devops',     items: ['Kubernetes', 'Docker', 'GitLab CI/CD', 'GitHub Actions', 'ArgoCD', 'Terraform', 'AWS', 'OVH', 'Cloudflare'] },
  { key: 'data',       items: ['PostgreSQL', 'Kafka', 'Oracle', 'Redis', 'Elasticsearch', 'Talend', 'Supabase'] },
  { key: 'monitoring', items: ['ELK Stack', 'Prometheus', 'Grafana', 'OpenTelemetry'] },
  { key: 'security',   items: ['Penetration Testing', 'Bug Bounty', 'OWASP Top 10', 'OAuth2 / OIDC', 'Zero Trust', 'CVE Analysis'] },
  { key: 'ai',         items: ['LLM Agents', 'Claude / GPT APIs', 'RAG Pipelines', 'n8n / Make', 'Twilio'] },
  { key: 'iot',        items: ['SNMP v1/v2c/v3', 'MQTT / AMQP', 'SSH', 'EtherCAT', 'IEC 61131-3', 'CODESYS'] },
  { key: 'tools',      items: ['Git / GitOps', 'Jira', 'Figma', 'Playwright', 'JUnit / Pitest', 'Postman', 'Agile / Scrum'] },
]

export default function Skills() {
  const gridRef = useRef(null)
  const { t } = useT()

  function handleMouseMove(e) {
    const cards = gridRef.current.querySelectorAll('.skill-card')
    cards.forEach((c) => {
      const r = c.getBoundingClientRect()
      c.style.setProperty('--mx', e.clientX - r.left + 'px')
      c.style.setProperty('--my', e.clientY - r.top + 'px')
    })
  }

  return (
    <section className="skills-section">
      <div className="section-header">
        <div className="section-label">{t('skills.label')}</div>
        <h2 className="section-title">{t('skills.title')}</h2>
      </div>

      <div className="skills-grid" ref={gridRef} onMouseMove={handleMouseMove}>
        {skillCategories.map((cat, i) => (
          <motion.div
            key={cat.key}
            className="skill-card"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="skill-category">{t(`skills.categories.${cat.key}`)}</div>
            <div className="skill-items">
              {cat.items.map((item) => (
                <span key={item} className="skill-item">{item}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
