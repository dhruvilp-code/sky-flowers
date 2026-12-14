import { AnimatePresence, m } from 'framer-motion'
import { useCallback, useEffect, useRef, useState } from 'react'
import photos from 'virtual:photos'
import Bouquet from './Bouquet'
import Reveal from './Reveal'
import { Arrow, Close } from './Icons'
import { copy, photoCaptions, placeholderSlots } from '../data/site'

const PLACEHOLDER_LOOKS = [
  { mood: 'pastel', flowers: 'tulips', size: 'medium', bg: 'from-blush-2 to-blush' },
  { mood: 'warm', flowers: 'roses', size: 'small', bg: 'from-[#fbeadb] to-[#f5d3bd]' },
  { mood: 'red', flowers: 'roses', size: 'large', bg: 'from-[#f6ece6] to-[#ecd6cf]' },
  { mood: 'pastel', flowers: 'mixed', size: 'large', bg: 'from-sage to-[#d5e3d8]' },
  { mood: 'warm', flowers: 'tulips', size: 'small', bg: 'from-cream-2 to-[#eadfcf]' },
  { mood: 'red', flowers: 'mixed', size: 'medium', bg: 'from-blush-2 to-[#f1d4cc]' },
]

const items = photos.length
  ? photos.map((file) => ({
      src: `${import.meta.env.BASE_URL}photos/${file}`,
      alt: photoCaptions[file] ?? 'A Sky Flowers bouquet',
      caption: photoCaptions[file],
    }))
  : Array.from({ length: placeholderSlots }, (_, i) => ({
      placeholder: PLACEHOLDER_LOOKS[i % PLACEHOLDER_LOOKS.length],
      alt: `Photo slot ${i + 1}: real bouquet photo coming soon`,
      caption: 'Real photo coming soon',
    }))

function Placeholder({ look, big }) {
  return (
    <div className={`grain relative h-full w-full bg-gradient-to-br ${look.bg}`}>
      <Bouquet sizeId={look.size} moodId={look.mood} flowerId={look.flowers} className={`absolute inset-x-0 bottom-0 ${big ? 'h-[88%]' : 'h-[86%]'} w-full`} title="Illustration standing in for a real photo" />
      <span className="absolute left-3 top-3 rounded-full bg-paper/85 px-2.5 py-1 text-[11px] font-medium tracking-wide text-muted backdrop-blur">Photo coming soon</span>
    </div>
  )
}

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const [dir, setDir] = useState(0)
  const triggers = useRef([])

  const show = useCallback(
    (next) => {
      setDir(next > open ? 1 : -1)
      setOpen((next + items.length) % items.length)
    },
    [open],
  )

  const close = useCallback(() => {
    const idx = open
    setOpen(null)
    requestAnimationFrame(() => triggers.current[idx]?.focus())
  }, [open])

  return (
    <section id="gallery" className="py-16 md:py-24" aria-labelledby="gallery-title">
      <div className="wrap">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4 md:mb-12">
          <div className="max-w-xl">
            <p className="eyebrow mb-3">{copy.gallery.eyebrow}</p>
            <h2 id="gallery-title" className="text-4xl font-semibold tracking-tight md:text-5xl">
              {copy.gallery.title}
            </h2>
            <p className="mt-3 text-muted">{copy.gallery.body}</p>
          </div>
        </Reveal>

        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal as="li" key={i} delay={(i % 3) * 0.08}>
              <button
                ref={(el) => (triggers.current[i] = el)}
                type="button"
                onClick={() => {
                  setDir(0)
                  setOpen(i)
                }}
                aria-label={`Open ${it.alt}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-cream-2"
              >
                <div className="absolute inset-0 transition-transform duration-700 ease-out-soft group-hover:scale-[1.04]">
                  {it.placeholder ? (
                    <Placeholder look={it.placeholder} />
                  ) : (
                    <img src={it.src} alt={it.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                  )}
                </div>
                <span className="absolute inset-0 bg-green-deep/0 transition-colors duration-300 group-hover:bg-green-deep/10" />
                <span className="absolute bottom-3 right-3 grid size-9 translate-y-1 place-items-center rounded-full bg-paper/90 text-green opacity-0 shadow transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
                    <path d="M8 3H3v5M12 3h5v5M8 17H3v-5M12 17h5v-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </button>
            </Reveal>
          ))}
        </ul>
      </div>

      <AnimatePresence>{open !== null && <Lightbox index={open} dir={dir} onClose={close} onGo={show} />}</AnimatePresence>
    </section>
  )
}

function Lightbox({ index, dir, onClose, onGo }) {
  const it = items[index]
  const closeRef = useRef(null)
  const touch = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onGo(index + 1)
      if (e.key === 'ArrowLeft') onGo(index - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, onClose, onGo])

  const onTouchStart = (e) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x
    const dy = t.clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) onGo(index + (dx < 0 ? 1 : -1))
    else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) onClose()
  }

  return (
    <m.div
      role="dialog"
      aria-modal="true"
      aria-label="Bouquet photo viewer"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="fixed inset-0 z-[70] flex flex-col bg-green-deep/95 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex items-center justify-between px-4 py-3 text-cream sm:px-6">
        <p className="text-sm tabular-nums text-cream/75" aria-live="polite">
          {index + 1} / {items.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="grid size-11 place-items-center rounded-full transition hover:bg-white/10">
          <Close />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <AnimatePresence mode="popLayout" initial={false} custom={dir}>
          <m.figure
            key={index}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -60 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-full w-full max-w-3xl flex-col items-center"
          >
            {it.placeholder ? (
              <div className="aspect-[4/5] w-[min(100%,calc(min(72vh,640px)*0.8))] overflow-hidden rounded-2xl">
                <Placeholder look={it.placeholder} big />
              </div>
            ) : (
              <img src={it.src} alt={it.alt} className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl" draggable="false" />
            )}
            {it.caption && <figcaption className="mt-3 text-center text-sm text-cream/80">{it.caption}</figcaption>}
          </m.figure>
        </AnimatePresence>

        {items.length > 1 && (
          <>
            <button type="button" onClick={() => onGo(index - 1)} aria-label="Previous photo" className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-cream transition hover:bg-white/20 sm:grid">
              <Arrow left />
            </button>
            <button type="button" onClick={() => onGo(index + 1)} aria-label="Next photo" className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-cream transition hover:bg-white/20 sm:grid">
              <Arrow />
            </button>
          </>
        )}
      </div>

      <p className="pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 text-center text-xs text-cream/55 sm:hidden">Swipe to browse · swipe down to close</p>
      <div className="hidden pb-5 sm:block" />
    </m.div>
  )
}
