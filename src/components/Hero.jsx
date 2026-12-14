import { m, useReducedMotion } from 'framer-motion'
import Bouquet from './Bouquet'
import Petals from './Petals'
import { copy } from '../data/site'

const facts = ['Tulips & roses in your colours', '3 sizes, from $65', '10% off your first order']

const up = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  const reduced = useReducedMotion()
  const h = copy.hero
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="wrap relative z-10 grid items-center gap-8 pb-14 pt-2 md:grid-cols-[1.05fr_1fr] md:gap-12 md:pb-24 md:pt-10">
        <div>
          <m.p {...up(0.05)} className="eyebrow mb-4">
            {h.eyebrow}
          </m.p>
          <m.h1 {...up(0.12)} className="text-[clamp(2.6rem,8vw,4.6rem)] font-semibold leading-[1.02] tracking-[-0.015em]">
            {h.titleStart} <em className="font-normal text-coral-deep">{h.titleAccent}</em> {h.titleEnd}
          </m.h1>
          <m.p {...up(0.22)} className="mt-5 max-w-md text-[17px] leading-relaxed text-muted">
            {h.body}
          </m.p>
          <m.div {...up(0.3)} className="mt-7 flex flex-wrap gap-3">
            <a id="hero-cta" href="#build" className="btn btn-primary group">
              {h.primary}
              <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </a>
            <a href="#gallery" className="btn btn-ghost">
              {h.secondary}
            </a>
          </m.div>
          <m.ul {...up(0.4)} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-coral" />
                {f}
              </li>
            ))}
          </m.ul>
        </div>

        <m.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="grain relative order-first mx-auto aspect-[5/4] w-full max-w-[520px] overflow-hidden rounded-[1.75rem] sm:aspect-square md:order-none md:rounded-[2rem] bg-[radial-gradient(120%_90%_at_30%_15%,#fbeee8_0%,#f3d9d3_55%,#ecc9be_100%)]"
        >
          <div aria-hidden="true" className="absolute -right-16 -top-16 size-56 rounded-full bg-peach/30 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-20 -left-10 size-64 rounded-full bg-sage/70 blur-2xl" />
          <Bouquet bloom sway={!reduced} sizeId="large" moodId="pastel" flowerId="mixed" className="absolute inset-x-0 bottom-0 h-[96%] w-full" title="A hand-wrapped bouquet of pastel roses and tulips" />
          <a
            href="#build"
            className="absolute left-3 top-3 rotate-[-4deg] rounded-xl bg-paper/90 px-3 py-1.5 sm:px-3.5 sm:py-2 text-left shadow-sm backdrop-blur transition duration-300 hover:rotate-0 hover:shadow-md sm:left-6 sm:top-6"
          >
            <span className="block font-serif text-[15px] italic text-green">Design your own</span>
            <span className="block text-xs text-muted">Size, colours, flowers →</span>
          </a>
        </m.div>
      </div>
      <div className="pointer-events-none absolute inset-0 z-20">
        <Petals reduced={reduced} />
      </div>
    </section>
  )
}
