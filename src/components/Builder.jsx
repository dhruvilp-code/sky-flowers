import { AnimatePresence, m } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { copy, sizes } from '../data/site'
import Reveal from './Reveal'
import Preview from './builder/Preview'
import { SizeStep, MoodStep, FlowerStep, DeliveryStep, ExtrasStep, ReviewStep, validateDelivery } from './builder/Steps'
import { Arrow } from './Icons'

const STORAGE_KEY = 'sky-flowers-order-v1'

const blank = {
  size: 'medium',
  mood: 'pastel',
  customColors: [],
  colorNote: '',
  flowers: 'mixed',
  name: '',
  phone: '',
  address: '',
  date: '',
  time: '',
  surprise: false,
  card: '',
  firstOrder: false,
}

const STEPS = [
  { id: 'size', label: 'Size', title: 'Pick a size', Body: SizeStep },
  { id: 'mood', label: 'Colours', title: 'Choose a colour mood', Body: MoodStep },
  { id: 'flowers', label: 'Flowers', title: 'Which flowers?', Body: FlowerStep },
  { id: 'delivery', label: 'Delivery', title: 'Where and when', Body: DeliveryStep },
  { id: 'extras', label: 'Extras', title: 'Finishing touches', Body: ExtrasStep },
  { id: 'review', label: 'Review', title: 'Check your order', Body: ReviewStep },
]
const DELIVERY = 3

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    // Dates in the past are useless, so drop them on return visits.
    if (saved?.date && saved.date < new Date().toISOString().slice(0, 10)) saved.date = ''
    // Sizes changed (Standard and Extra Large were dropped), so reset an old saved size.
    if (saved && !sizes.some((s) => s.id === saved.size)) delete saved.size
    return { ...blank, ...saved }
  } catch {
    return blank
  }
}

export default function Builder() {
  const [order, setOrder] = useState(load)
  const [step, setStep] = useState(0)
  const [dir, setDir] = useState(1)
  const [showErrors, setShowErrors] = useState(false)
  const cardRef = useRef(null)
  const previewRef = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(order))
    } catch {
      /* private mode: fine, just no memory */
    }
  }, [order])

  const set = (patch) => setOrder((o) => ({ ...o, ...patch }))
  const errors = validateDelivery(order)
  const deliveryOk = Object.keys(errors).length === 0

  const go = (next) => {
    if (next > DELIVERY && step <= DELIVERY && !deliveryOk) {
      setShowErrors(true)
      if (step !== DELIVERY) move(DELIVERY)
      return
    }
    move(next)
  }

  const move = (next) => {
    setDir(next > step ? 1 : -1)
    setStep(next)
    // Bring the top of the card back into view if the user had scrolled down a long step.
    requestAnimationFrame(() => {
      const card = cardRef.current
      if (!card) return
      const mobile = window.matchMedia('(max-width: 1023px)').matches
      const offset = mobile ? 64 + (previewRef.current?.offsetHeight ?? 0) : 96
      const top = card.getBoundingClientRect().top
      if (top < offset) window.scrollTo({ top: window.scrollY + top - offset - 8, behavior: 'smooth' })
    })
  }

  const { Body, title } = STEPS[step]
  const last = step === STEPS.length - 1

  return (
    <section id="build" className="relative py-16 md:py-24" aria-labelledby="build-title">
      <div className="wrap">
        <Reveal className="mb-8 max-w-xl md:mb-12">
          <p className="eyebrow mb-3">{copy.builder.eyebrow}</p>
          <h2 id="build-title" className="text-4xl font-semibold tracking-tight md:text-5xl">
            {copy.builder.title}
          </h2>
          <p className="mt-3 text-muted">{copy.builder.body}</p>
        </Reveal>

        <div className="grid gap-4 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start lg:gap-10">
          <div ref={previewRef} className="sticky top-16 z-20 -mx-4 bg-cream px-4 pb-3 pt-2 sm:-mx-6 sm:px-6 lg:top-24 lg:mx-0 lg:bg-transparent lg:p-0">
            <Preview order={order} compact={step >= DELIVERY} />
          </div>

          <div ref={cardRef} data-builder-card className="rounded-[1.75rem] border border-line bg-paper p-5 shadow-[0_30px_60px_-40px_rgb(47_74_58/0.35)] sm:p-8">
            <Progress step={step} steps={STEPS} onJump={(i) => (i < step ? move(i) : go(i))} />

            <div className="relative mt-6 min-h-[340px]">
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <m.div
                  key={step}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -28 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <h3 className="mb-5 text-2xl font-semibold sm:text-[28px]">{title}</h3>
                  <Body order={order} set={set} errors={showErrors ? errors : {}} goTo={move} />
                </m.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 flex items-center justify-between gap-3 border-t border-line pt-5">
              <button
                type="button"
                onClick={() => move(step - 1)}
                disabled={step === 0}
                className="btn -ml-3 px-3 text-green hover:bg-sage/60 disabled:pointer-events-none disabled:opacity-0"
              >
                <Arrow left /> Back
              </button>
              {!last && (
                <button type="button" onClick={() => go(step + 1)} className="btn btn-primary group">
                  {step === STEPS.length - 2 ? 'Review order' : 'Next'}
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Progress({ step, steps, onJump }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <p className="font-medium text-green">
          Step {step + 1} <span className="text-muted">of {steps.length}</span>
        </p>
        <p className="text-muted sm:hidden">{steps[step].label}</p>
      </div>
      <ol className="mt-3 grid grid-cols-6 gap-1.5">
        {steps.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => onJump(i)}
              aria-current={i === step ? 'step' : undefined}
              aria-label={`Step ${i + 1}: ${s.label}`}
              className="group block w-full py-1 text-left"
            >
              <span className="block h-1.5 overflow-hidden rounded-full bg-line">
                <span
                  className={`block h-full rounded-full bg-green transition-transform duration-500 ease-out-soft origin-left ${
                    i <= step ? 'scale-x-100' : 'scale-x-0'
                  } ${i < step ? 'group-hover:bg-green-2' : ''}`}
                />
              </span>
              <span
                className={`mt-2 hidden text-xs transition-colors sm:block ${
                  i === step ? 'font-semibold text-green' : 'text-muted group-hover:text-green'
                }`}
              >
                {s.label}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}
