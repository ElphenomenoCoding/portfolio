import { useEffect, useRef, useState } from 'react'
import { Globe, Check, ChevronDown } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useT } from '../i18n/I18nContext'

const options = [
  { code: 'en', label: 'English',   short: 'EN' },
  { code: 'fr', label: 'Français',  short: 'FR' },
]

export default function LanguageSwitcher() {
  const { locale, setLocale } = useT()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    if (!open) return
    function onDown(e) {
      if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false)
    }
    function onKey(e) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const current = options.find((o) => o.code === locale) || options[0]

  return (
    <div className="lang" ref={rootRef}>
      <button
        type="button"
        className={`lang-trigger ${open ? 'is-open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <Globe size={14} strokeWidth={2} />
        <span className="lang-trigger-code">{current.short}</span>
        <ChevronDown size={13} strokeWidth={2} className="lang-chevron" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="lang-menu"
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
          >
            {options.map((o) => {
              const active = o.code === locale
              return (
                <li key={o.code}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={active}
                    className={`lang-option ${active ? 'active' : ''}`}
                    onClick={() => { setLocale(o.code); setOpen(false) }}
                  >
                    <span className="lang-option-code">{o.short}</span>
                    <span className="lang-option-label">{o.label}</span>
                    {active && <Check size={14} strokeWidth={2.4} className="lang-option-check" />}
                  </button>
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
