import { motion } from 'framer-motion'
import { ArrowUpRight, Download, Mail, Shield } from 'lucide-react'
import { useT } from '../i18n/I18nContext'
import { IconLinkedIn, IconGitHub } from './BrandIcons'

const listVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, staggerChildren: 0.08 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
}

const SOCIALS = [
  { key: 'linkedin',  href: 'https://www.linkedin.com/in/yacine-benakmoume/', Icon: IconLinkedIn },
  { key: 'github',    href: 'https://github.com/ElphenomenoCoding',           Icon: IconGitHub },
  { key: 'email',     href: 'mailto:yac.benakmoume@gmail.com',                Icon: Mail },
]

const HIGHLIGHTS = ['focus', 'recent', 'availability']

export default function AboutCV() {
  const { t } = useT()

  return (
    <section className="about-section">
      <div className="about-container">
        <motion.div
          className="about-glass"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <div className="about-glass-overlay" aria-hidden="true" />

          <div className="about-grid">
            {/* LEFT — Main content */}
            <div className="about-left">
              <span className="about-badge">{t('about.badge')}</span>

              <div className="about-headings">
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="about-title"
                >
                  {t('about.title')}
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="about-intro"
                >
                  {t('about.intro')}
                </motion.p>
              </div>

              <div className="about-highlights">
                {HIGHLIGHTS.map((key, index) => (
                  <motion.div
                    key={key}
                    className="about-highlight"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 * index }}
                    whileHover={{ y: -4 }}
                  >
                    <div className="about-highlight-inner">
                      <p className="about-highlight-title">
                        {t(`about.highlights.${key}.title`)}
                      </p>
                      <p className="about-highlight-desc">
                        {t(`about.highlights.${key}.desc`)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="about-cta-row"
              >
                <a
                  href={t('about.cvHref')}
                  download
                  className="about-cta"
                >
                  <Download size={16} strokeWidth={2.2} />
                  {t('about.cta')}
                  <ArrowUpRight size={16} strokeWidth={2.2} className="about-cta-arrow" />
                </a>
              </motion.div>
            </div>

            {/* RIGHT — Profile card */}
            <div className="about-right">
              <div className="about-profile-glow" aria-hidden="true" />
              <div className="about-profile">
                <div className="about-profile-header">
                  <motion.div
                    className="about-avatar-wrap"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                  >
                    <div className="about-avatar-glow" />
                    <img
                      src="/1770729532675.jpg"
                      alt={t('about.profileTitle')}
                      className="about-avatar"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <h3 className="about-profile-title">{t('about.profileTitle')}</h3>
                    <p className="about-profile-role">{t('about.profileRole')}</p>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="about-profile-tagline"
                  >
                    {t('about.profileTagline')}
                  </motion.p>
                </div>

                <motion.div
                  className="about-socials"
                  variants={listVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-80px' }}
                >
                  {SOCIALS.map(({ key, href, Icon }) => (
                    <motion.a
                      key={key}
                      variants={itemVariants}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="about-social"
                      whileHover={{ scale: 1.01, y: -2 }}
                      whileTap={{ scale: 0.985 }}
                    >
                      <div className="about-social-left">
                        <span className="about-social-icon">
                          <Icon size={16} />
                        </span>
                        <div>
                          <p className="about-social-label">{t(`about.socials.${key}.label`)}</p>
                          <p className="about-social-handle">{t(`about.socials.${key}.handle`)}</p>
                        </div>
                      </div>
                      <ArrowUpRight size={14} strokeWidth={2} className="about-social-arrow" />
                    </motion.a>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
