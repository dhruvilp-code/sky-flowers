import { AnimatePresence, m } from 'framer-motion'
import Bouquet from '../Bouquet'
import { flowers, moods, shop, sizes } from '../../data/site'

// The live bouquet. On phones it sticks under the header and shrinks to a
// compact strip once the customer reaches the delivery form.
export default function Preview({ order, compact }) {
  const mood = moods.find((x) => x.id === order.mood)
  const size = sizes.find((s) => s.id === order.size)
  const flower = flowers.find((f) => f.id === order.flowers)
  const [from, to] = mood.tint

  return (
    <div
      className={`grain relative overflow-hidden rounded-[1.5rem] transition-[height,background-color] duration-500 ease-out-soft lg:aspect-[4/4.3] lg:h-auto lg:rounded-[2rem] ${
        compact ? 'h-[84px]' : 'h-[min(46vh,300px)]'
      }`}
      style={{ backgroundColor: to }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 transition-opacity duration-500"
        style={{ background: `radial-gradient(110% 80% at 50% 10%, ${from} 0%, transparent 70%)` }}
      />

      <div
        className={`absolute transition-all duration-500 ease-out-soft lg:bottom-16 lg:left-1/2 lg:top-8 lg:w-[86%] lg:-translate-x-1/2 ${
          compact ? 'bottom-1 left-2 top-1 w-[64px] translate-x-0' : 'bottom-10 left-1/2 top-2 w-[min(78%,280px)] -translate-x-1/2'
        }`}
      >
        <Bouquet sizeId={order.size} moodId={order.mood} customColors={order.customColors} flowerId={order.flowers} className="h-full w-full" />
      </div>

      {/* compact strip text (phones only) */}
      <div
        className={`absolute inset-y-0 left-[84px] right-4 flex flex-col justify-center transition-opacity duration-300 lg:hidden ${
          compact ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!compact}
      >
        <p className="font-serif text-lg leading-tight text-green">{size.label} bouquet</p>
        <p className="truncate text-sm text-muted">
          {mood.label} · {flower.label}
        </p>
      </div>

      {/* chips */}
      <div
        className={`absolute inset-x-3 bottom-3 flex flex-wrap justify-center gap-1.5 transition-opacity duration-300 lg:inset-x-6 lg:bottom-6 lg:opacity-100 ${
          compact ? 'pointer-events-none opacity-0' : 'opacity-100'
        }`}
        aria-live="polite"
      >
        {[size.label, mood.label, flower.label].map((t) => (
          <AnimatePresence key={t} mode="popLayout" initial={false}>
            <m.span
              key={t}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="rounded-full bg-paper/85 px-3 py-1 text-xs font-medium text-green shadow-sm backdrop-blur"
            >
              {t}
            </m.span>
          </AnimatePresence>
        ))}
      </div>

      <AnimatePresence>
        {order.firstOrder && (
          <m.div
            initial={{ opacity: 0, scale: 0.6, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: -8 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className={`absolute right-3 top-3 grid size-16 place-items-center rounded-full bg-coral text-center text-cream shadow-md lg:right-6 lg:top-6 lg:size-20 ${compact ? 'max-lg:hidden' : ''}`}
          >
            <span className="font-serif text-xl leading-none lg:text-2xl">
              {shop.firstOrderDiscount}%<span className="block font-sans text-[10px] uppercase tracking-wider">off</span>
            </span>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
