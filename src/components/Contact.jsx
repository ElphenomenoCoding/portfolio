import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Link2, Send } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useT } from '../i18n/I18nContext'
import { IconLinkedIn, IconGitHub } from './BrandIcons'

gsap.registerPlugin(ScrollTrigger)

export default function Contact() {
  const { t } = useT()

  useEffect(() => {
    const wrapper = document.querySelector('.contact-section-wrapper')
    if (!wrapper || window.innerWidth <= 768) return

    const tl1 = gsap.to('#cLeft', {
      xPercent: -100,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: wrapper,
        start: 'top top',
        end: '60% top',
        scrub: 0.5,
      },
    })

    const tl2 = gsap.to('#cRight', {
      xPercent: 100,
      ease: 'power2.inOut',
      scrollTrigger: {
        trigger: wrapper,
        start: 'top top',
        end: '60% top',
        scrub: 0.5,
      },
    })

    return () => {
      tl1.scrollTrigger?.kill()
      tl2.scrollTrigger?.kill()
    }
  }, [])

  return (
    <section className="contact-section-wrapper">
      <div className="contact-sticky">
        <section className="contact-section">
          <div className="contact-section-inner">
            <motion.h2
              className="contact-title"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >{t('contact.title')}</motion.h2>
            <p className="contact-subtitle">{t('contact.subtitle')}</p>

            <div className="contact-container">
              <div className="contact-info">
                <div className="contact-info-item">
                  <div className="contact-info-icon"><Mail size={20} strokeWidth={2} /></div>
                  <div className="contact-info-content">
                    <div className="contact-info-label">{t('contact.infoEmailLabel')}</div>
                    <div className="contact-info-text">
                      <a href="mailto:yac.benakmoume@gmail.com">yac.benakmoume@gmail.com</a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><Phone size={20} strokeWidth={2} /></div>
                  <div className="contact-info-content">
                    <div className="contact-info-label">{t('contact.infoPhoneLabel')}</div>
                    <div className="contact-info-text">
                      <a href="tel:+33626329071">+33 6 26 32 90 71</a>
                    </div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><MapPin size={20} strokeWidth={2} /></div>
                  <div className="contact-info-content">
                    <div className="contact-info-label">{t('contact.infoLocationLabel')}</div>
                    <div className="contact-info-text">{t('contact.infoLocationValue')}</div>
                  </div>
                </div>

                <div className="contact-info-item">
                  <div className="contact-info-icon"><Link2 size={20} strokeWidth={2} /></div>
                  <div className="contact-info-content">
                    <div className="contact-info-label">{t('contact.infoSocialsLabel')}</div>
                    <div className="contact-socials">
                      <a
                        href="https://www.linkedin.com/in/yacine-benakmoume/"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-social-link"
                        aria-label="LinkedIn"
                        title="LinkedIn"
                      ><IconLinkedIn size={18} /></a>
                      <a
                        href="https://github.com/ElphenomenoCoding"
                        target="_blank"
                        rel="noreferrer"
                        className="contact-social-link"
                        aria-label="GitHub"
                        title="GitHub"
                      ><IconGitHub size={18} /></a>
                    </div>
                  </div>
                </div>
              </div>

              <form className="contact-form" id="contactForm">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">{t('contact.formName')}</label>
                  <input type="text" id="name" name="name" className="form-input" placeholder={t('contact.formNamePh')} required />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">{t('contact.formEmail')}</label>
                  <input type="email" id="email" name="email" className="form-input" placeholder={t('contact.formEmailPh')} required />
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">{t('contact.formSubject')}</label>
                  <input type="text" id="subject" name="subject" className="form-input" placeholder={t('contact.formSubjectPh')} required />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">{t('contact.formMessage')}</label>
                  <textarea id="message" name="message" className="form-textarea" placeholder={t('contact.formMessagePh')} required></textarea>
                </div>

                <button type="submit" className="form-submit">
                  <Send size={16} strokeWidth={2.2} />
                  {t('contact.formSubmit')}
                </button>
              </form>
            </div>
          </div>
        </section>
        <div className="curtain-left" id="cLeft"><h2>{t('contact.curtainLeft')}</h2></div>
        <div className="curtain-right" id="cRight"><h2>{t('contact.curtainRight')}</h2></div>
      </div>
    </section>
  )
}
