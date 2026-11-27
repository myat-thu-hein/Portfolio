import { ArrowUp } from 'lucide-react'
import { AnimatePresence, m } from 'motion/react'
import { useEffect, useState } from 'react'
import { useI18n } from '@/i18n/context'
import { scrollToTop } from '@/utils/scroll'

/** Floating "back to top" button: appears after scrolling down, hides over the footer. */
export function BackToTop() {
  const { t } = useI18n()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let footerVisible = false
    const update = () => setVisible(window.scrollY > window.innerHeight * 1.2 && !footerVisible)
    const footer = document.querySelector('footer')
    const observer = new IntersectionObserver(([entry]) => {
      footerVisible = entry.isIntersecting
      update()
    })
    if (footer) observer.observe(footer)
    window.addEventListener('scroll', update, { passive: true })
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', update)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          onClick={scrollToTop}
          aria-label={t.a11y.backToTop}
          title={t.a11y.backToTop}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="glass fixed bottom-5 right-5 z-30 grid size-11 place-items-center rounded-2xl border border-line text-fg-muted shadow-lift transition-colors hover:border-accent/50 hover:text-fg sm:bottom-6 sm:right-6"
        >
          <ArrowUp aria-hidden className="size-5" />
        </m.button>
      )}
    </AnimatePresence>
  )
}
