import { motion } from 'framer-motion'

const techs = [
  'Java', 'Spring Boot', 'Angular', 'React', 'TypeScript', 'Python',
  'Kubernetes', 'Docker', 'Kafka', 'PostgreSQL', 'AWS', 'GitLab CI/CD',
  'Node.js', 'Next.js', 'FastAPI', 'Redis', 'Elasticsearch', 'MQTT',
  'SNMP', 'EtherCAT', 'Claude API', 'RAG', 'n8n', 'Terraform',
]

export default function TechMarquee() {
  const loop = [...techs, ...techs]

  return (
    <div className="tech-marquee" aria-hidden="true">
      <motion.div
        className="tech-marquee-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      >
        {loop.map((t, i) => (
          <span key={i} className="tech-marquee-item">
            <span className="tech-marquee-dot" />
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  )
}
