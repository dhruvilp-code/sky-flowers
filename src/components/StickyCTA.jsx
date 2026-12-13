import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useState } from 'react'

// Phone-only "Build a bouquet" bar. Shows once the hero button scrolls away,
// hides while the builder itself is on screen.
export default function StickyCTA() {
  const [heroVisible, setHeroVisible] = useState(true)
  const [builderVisible, setBuilderVisible] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('hero-cta')
    const builder = document.getElementById('build')
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) setHeroVisible(e.isIntersecting)
        if (e.target === builder) setBuilderVisible(e.isIntersecting)
      }
    })
    hero && io.observe(hero)
    builder && io.observe(builder)
    return () => io.disconnect()
  }, [])

  const show = !heroVisible && !builderVisible
  return (
    <AnimatePresence>
      {show && (
        <m.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 px-4 pb-[max(0.875rem,env(safe-area-inset-bottom))] pt-3 md:hidden"
        >
          <a href="#build" className="btn btn-primary w-full text-base shadow-[0_12px_30px_-8px_rgb(34_55_43/0.6)]">
            Build a bouquet
            <span aria-hidden="true">→</span>
          </a>
        </m.div>
      )}
    </AnimatePresence>
  )
}
