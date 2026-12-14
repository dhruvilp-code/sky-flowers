import { AnimatePresence, m } from 'framer-motion'
import { useId, useState } from 'react'
import Bouquet from '../Bouquet'
import { Check, FlowerGlyph, MessageIcon } from '../Icons'
import { cardMessageMax, customSwatches, discounted, flowers, formatPrice, moods, shop, SHOP_NUMBER_DISPLAY, sizes, timeWindows } from '../../data/site'
import { formatDate, moodText, orderMessage, smsLink, waLink } from '../../lib/whatsapp'

const today = () => {
  const d = new Date()
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
}

export function validateDelivery(o) {
  const e = {}
  if (!o.name.trim()) e.name = 'Add your name so we know who it’s from.'
  if (o.phone.replace(/\D/g, '').length < 7) e.phone = 'Add the recipient’s phone number for the driver.'
  if (o.address.trim().length < 6) e.address = 'Add the full delivery address.'
  if (!o.date) e.date = 'Pick a delivery date.'
  else if (o.date < today()) e.date = 'That date has passed. Pick today or later.'
  if (!o.time) e.time = 'Pick a time window.'
  return e
}

/* ---------- shared bits ---------- */

function Choice({ name, value, checked, onChange, className = '', children }) {
  return (
    <label
      className={`group relative flex cursor-pointer rounded-2xl border bg-paper transition duration-200 ease-out-soft hover:-translate-y-0.5 hover:border-green/50 hover:shadow-[0_10px_24px_-16px_rgb(47_74_58/0.5)] has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-coral has-[:focus-visible]:ring-offset-2 ${
        checked ? 'border-green bg-sage/50 shadow-[inset_0_0_0_1px_var(--color-green)]' : 'border-line'
      } ${className}`}
    >
      <input type="radio" name={name} value={value} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden="true"
        className={`absolute right-3 top-3 grid size-5 place-items-center rounded-full transition duration-200 ${
          checked ? 'scale-100 bg-green text-cream' : 'scale-75 border border-line bg-paper text-transparent'
        }`}
      >
        <Check />
      </span>
      {children}
    </label>
  )
}

function Field({ label, hint, error, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {hint && <span className="ml-1.5 font-normal text-muted">{hint}</span>}
      </label>
      {children}
      <AnimatePresence initial={false}>
        {error && (
          <m.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden pt-1.5 text-sm text-coral-deep"
          >
            {error}
          </m.p>
        )}
      </AnimatePresence>
    </div>
  )
}

function Switch({ checked, onChange, label, description }) {
  const id = useId()
  return (
    <div className="flex items-start justify-between gap-4 rounded-2xl border border-line bg-paper p-4">
      <div>
        <p id={id} className="font-medium text-ink">
          {label}
        </p>
        <p className="mt-0.5 text-sm text-muted">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={id}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 h-8 w-14 shrink-0 rounded-full transition-colors duration-300 ${checked ? 'bg-green' : 'bg-line hover:bg-[#ddd0c2]'}`}
      >
        <span
          className={`absolute left-1 top-1 size-6 rounded-full bg-paper shadow transition-transform duration-300 ease-out-soft ${
            checked ? 'translate-x-6' : ''
          }`}
        />
      </button>
    </div>
  )
}

/* ---------- steps ---------- */

export function SizeStep({ order, set }) {
  return (
    <fieldset>
      <legend className="sr-only">Bouquet size</legend>
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {sizes.map((s) => (
          <Choice key={s.id} name="size" value={s.id} checked={order.size === s.id} onChange={() => set({ size: s.id })} className="flex-col items-center px-2 pb-4 pt-3 text-center sm:px-3">
            <Bouquet sizeId={s.id} moodId={order.mood} customColors={order.customColors} flowerId={order.flowers} className="h-20 w-20 transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28" title={`${s.label} bouquet`} />
            <span className="mt-1 font-serif text-lg font-semibold text-green">{s.label}</span>
            <span className="text-base font-semibold tabular-nums text-ink">{formatPrice(s.price)}</span>
            <span className="mt-0.5 text-[13px] leading-snug text-muted">{s.blurb}</span>
          </Choice>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">Same care in every size. First order? You get {shop.firstOrderDiscount}% off at the end.</p>
    </fieldset>
  )
}

export function MoodStep({ order, set }) {
  const toggle = (hex) => {
    const has = order.customColors.includes(hex)
    if (has) set({ customColors: order.customColors.filter((c) => c !== hex) })
    else if (order.customColors.length < 3) set({ customColors: [...order.customColors, hex] })
  }
  return (
    <fieldset>
      <legend className="sr-only">Colour mood</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        {moods.map((md) => {
          const dots = md.colors ?? (order.customColors.length ? order.customColors : ['#f4b6c4', '#f6e08a', '#a9c4ec'])
          return (
            <Choice key={md.id} name="mood" value={md.id} checked={order.mood === md.id} onChange={() => set({ mood: md.id })} className="flex-col p-4 pr-10">
              <span className="mb-3 flex -space-x-1.5">
                {dots.slice(0, 4).map((c, i) => (
                  <span key={c + i} className="size-7 rounded-full border-2 border-paper shadow-sm transition-transform duration-300 group-hover:translate-x-0.5" style={{ background: c }} />
                ))}
                {md.id === 'custom' && !order.customColors.length && (
                  <span className="grid size-7 place-items-center rounded-full border-2 border-paper bg-cream-2 text-sm text-green">+</span>
                )}
              </span>
              <span className="font-serif text-lg font-semibold text-green">{md.label}</span>
              <span className="text-sm text-muted">{md.blurb}</span>
            </Choice>
          )
        })}
      </div>

      <AnimatePresence initial={false}>
        {order.mood === 'custom' && (
          <m.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="pt-5">
              <p className="mb-3 text-sm font-medium">
                Pick up to three <span className="font-normal text-muted">({order.customColors.length}/3)</span>
              </p>
              <div className="grid grid-cols-6 gap-2.5 sm:gap-3">
                {customSwatches.map((s) => {
                  const on = order.customColors.includes(s.hex)
                  const full = !on && order.customColors.length >= 3
                  return (
                    <button
                      key={s.hex}
                      type="button"
                      aria-pressed={on}
                      aria-label={s.name}
                      title={s.name}
                      disabled={full}
                      onClick={() => toggle(s.hex)}
                      className={`relative aspect-square rounded-full border transition duration-200 hover:scale-110 disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:scale-100 ${
                        on ? 'border-green ring-2 ring-green ring-offset-2 ring-offset-paper' : 'border-black/10'
                      }`}
                      style={{ background: s.hex }}
                    >
                      {on && (
                        <span className="absolute inset-0 grid place-items-center text-green">
                          <span className="grid size-5 place-items-center rounded-full bg-paper/90">
                            <Check />
                          </span>
                        </span>
                      )}
                    </button>
                  )
                })}
              </div>
              <div className="mt-5">
                <Field id="color-note" label="Anything specific?" hint="optional">
                  <input
                    id="color-note"
                    className="field"
                    value={order.colorNote}
                    maxLength={120}
                    onChange={(e) => set({ colorNote: e.target.value })}
                    placeholder="e.g. her favourite is lilac, no yellow"
                  />
                </Field>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </fieldset>
  )
}

export function FlowerStep({ order, set }) {
  return (
    <fieldset>
      <legend className="sr-only">Flowers</legend>
      <div className="grid gap-3">
        {flowers.map((f) => (
          <Choice key={f.id} name="flowers" value={f.id} checked={order.flowers === f.id} onChange={() => set({ flowers: f.id })} className="items-center gap-4 p-4 pr-12">
            <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-blush-2 transition-transform duration-300 group-hover:rotate-[-4deg]">
              <FlowerGlyph kind={f.id} />
            </span>
            <span>
              <span className="block font-serif text-lg font-semibold text-green">{f.label}</span>
              <span className="block text-sm text-muted">{f.blurb}</span>
            </span>
          </Choice>
        ))}
      </div>
      <p className="mt-4 text-sm text-muted">We pick the freshest stems on the day to match your colours.</p>
    </fieldset>
  )
}

export function DeliveryStep({ order, set, errors }) {
  const bind = (key) => ({
    id: `f-${key}`,
    value: order[key],
    onChange: (e) => set({ [key]: e.target.value }),
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `f-${key}-error` : undefined,
    className: `field ${errors[key] ? 'border-coral-deep/60' : ''}`,
  })
  return (
    <div className="grid gap-5">
      <Field id="f-name" label="Your name" error={errors.name}>
        <input {...bind('name')} autoComplete="name" placeholder="Who’s it from?" />
      </Field>
      <Field id="f-phone" label="Recipient’s phone" hint="for the driver only" error={errors.phone}>
        <input {...bind('phone')} type="tel" inputMode="tel" autoComplete="off" placeholder="Their mobile number" />
      </Field>
      <Field id="f-address" label="Delivery address" error={errors.address}>
        <textarea {...bind('address')} rows={3} autoComplete="street-address" placeholder="House number, street, area, postcode" className={`${bind('address').className} resize-none`} />
      </Field>
      <Field id="f-date" label="Delivery date" error={errors.date}>
        <input {...bind('date')} type="date" min={today()} />
      </Field>
      <fieldset>
        <legend className="mb-1.5 text-sm font-medium">Time window</legend>
        <div className="grid grid-cols-3 gap-2">
          {timeWindows.map((t) => {
            const on = order.time === t.id
            return (
              <label
                key={t.id}
                className={`flex min-h-14 cursor-pointer flex-col items-center justify-center rounded-2xl border px-2 py-2 text-center transition duration-200 hover:border-green/50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-coral ${
                  on ? 'border-green bg-green text-cream' : 'border-line bg-paper text-ink'
                }`}
              >
                <input type="radio" name="time" value={t.id} checked={on} onChange={() => set({ time: t.id })} className="sr-only" />
                <span className="text-sm font-semibold">{t.label}</span>
                {t.hint && <span className={`text-[11px] ${on ? 'text-cream/75' : 'text-muted'}`}>{t.hint}</span>}
              </label>
            )
          })}
        </div>
        <AnimatePresence initial={false}>
          {errors.time && (
            <m.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pt-1.5 text-sm text-coral-deep">
              {errors.time}
            </m.p>
          )}
        </AnimatePresence>
      </fieldset>
    </div>
  )
}

export function ExtrasStep({ order, set }) {
  return (
    <div className="grid gap-5">
      <Switch
        checked={order.surprise}
        onChange={(v) => set({ surprise: v })}
        label="Keep it a surprise"
        description="We won’t tell them who it’s from. The card can stay unsigned too."
      />
      <Field id="f-card" label="Card message" hint="optional">
        <textarea
          id="f-card"
          rows={3}
          maxLength={cardMessageMax}
          value={order.card}
          onChange={(e) => set({ card: e.target.value })}
          placeholder="Happy birthday! Love you lots."
          className="field resize-none"
        />
        <p className="mt-1 text-right text-xs text-muted">
          {order.card.length}/{cardMessageMax}
        </p>
      </Field>

      {/* a little gift-card preview */}
      <div className="relative mx-auto w-full max-w-sm rotate-[-1.5deg] rounded-xl bg-[#fffaf2] px-6 py-5 shadow-[0_14px_30px_-18px_rgb(31_42_36/0.45)] ring-1 ring-line transition-transform duration-300 hover:rotate-0">
        <span aria-hidden="true" className="absolute -top-2 left-1/2 h-4 w-12 -translate-x-1/2 rotate-2 rounded-sm bg-blush/80" />
        <p className="min-h-[3.5rem] whitespace-pre-line font-serif text-lg italic leading-snug text-green">
          {order.card.trim() || <span className="text-muted/60">Your message will appear here.</span>}
        </p>
        <p className="mt-3 text-right text-sm text-muted">{order.surprise ? '— a secret admirer' : order.name.trim() ? `— ${order.name.trim()}` : ''}</p>
      </div>
    </div>
  )
}

function Row({ label, children }) {
  return (
    <div className="flex gap-4 py-1.5 text-[15px]">
      <dt className="w-32 shrink-0 text-muted">{label}</dt>
      <dd className="min-w-0 break-words text-ink">{children}</dd>
    </div>
  )
}

function Group({ title, onEdit, children }) {
  return (
    <div className="py-4 first:pt-0">
      <div className="mb-1 flex items-center justify-between">
        <h4 className="font-serif text-lg font-semibold text-green">{title}</h4>
        <button type="button" onClick={onEdit} className="rounded-full px-3 py-1 text-sm font-medium text-coral-deep transition hover:bg-blush-2">
          Edit
        </button>
      </div>
      <dl>{children}</dl>
    </div>
  )
}

export function ReviewStep({ order, set, goTo }) {
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)
  const message = orderMessage(order, { plain: true })
  const slot = timeWindows.find((t) => t.id === order.time)?.label
  const price = sizes.find((s) => s.id === order.size).price

  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked: the message is visible below anyway */
    }
  }

  return (
    <div>
      <div className="divide-y divide-line">
        <Group title="Bouquet" onEdit={() => goTo(0)}>
          <Row label="Size">{sizes.find((s) => s.id === order.size).label}</Row>
          <Row label="Colours">{moodText(order)}</Row>
          <Row label="Flowers">{flowers.find((f) => f.id === order.flowers).label}</Row>
        </Group>
        <Group title="Delivery" onEdit={() => goTo(3)}>
          <Row label="From">{order.name}</Row>
          <Row label="Recipient’s phone">{order.phone}</Row>
          <Row label="Address"><span className="whitespace-pre-line">{order.address}</span></Row>
          <Row label="When">
            {formatDate(order.date)}
            {slot && `, ${slot.toLowerCase()}`}
          </Row>
        </Group>
        <Group title="Extras" onEdit={() => goTo(4)}>
          <Row label="Surprise">{order.surprise ? 'Yes, keep the sender secret' : 'No'}</Row>
          <Row label="Card">{order.card.trim() ? `“${order.card.trim()}”` : 'No card message'}</Row>
        </Group>
      </div>

      {/* price + discount */}
      <div className="mt-2 rounded-2xl bg-cream-2 p-4 sm:p-5">
        <div className="flex items-center justify-between text-[15px]">
          <span className="text-muted">Price</span>
          <span className="text-right font-medium tabular-nums text-ink">
            {order.firstOrder ? (
              <>
                <s className="mr-2 font-normal text-muted">{formatPrice(price)}</s>
                {formatPrice(discounted(price, shop.firstOrderDiscount))}
              </>
            ) : (
              formatPrice(price)
            )}
          </span>
        </div>
        <label className="mt-3 flex cursor-pointer items-center justify-between gap-3 border-t border-line pt-3">
          <span className="flex items-center gap-3">
            <input type="checkbox" checked={order.firstOrder} onChange={(e) => set({ firstOrder: e.target.checked })} className="size-5 accent-green" />
            <span className="text-[15px]">This is my first order</span>
          </span>
          <span className={`rounded-full px-2.5 py-1 text-sm font-semibold transition-colors ${order.firstOrder ? 'bg-coral text-cream' : 'bg-paper text-muted'}`}>
            −{shop.firstOrderDiscount}%
          </span>
        </label>
        <AnimatePresence initial={false}>
          {order.firstOrder && (
            <m.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden pt-2 text-sm text-green">
              First-order discount: {shop.firstOrderDiscount}% off. It’s included in your message.
            </m.p>
          )}
        </AnimatePresence>
      </div>

      <a
        href={smsLink(message)}
        onClick={() => setSent(true)}
        className="btn mt-5 w-full bg-green text-cream shadow-[0_10px_24px_-10px_rgb(47_74_58/0.7)] hover:bg-green-deep"
      >
        <MessageIcon /> Send order by text
      </a>
      <p className="mt-2 text-center text-sm text-muted">
        Prefer WhatsApp?{' '}
        <a
          href={waLink(orderMessage(order))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setSent(true)}
          className="font-medium text-green underline underline-offset-2 hover:no-underline"
        >
          Send it there instead
        </a>
      </p>
      <p className="mt-2 text-center text-xs text-muted">Nothing is charged here. Sky Flowers confirms availability and payment when they reply.</p>

      <AnimatePresence>
        {sent && (
          <m.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-4 rounded-xl bg-sage px-4 py-3 text-sm text-green">
            Your messages should open with the order filled in. Didn’t open?{' '}
            <button type="button" onClick={copyText} className="font-semibold underline underline-offset-2 hover:no-underline">
              {copied ? 'Copied!' : 'Copy the message'}
            </button>{' '}
            and text it to <a href={smsLink()} className="font-semibold whitespace-nowrap">{SHOP_NUMBER_DISPLAY}</a>.
          </m.p>
        )}
      </AnimatePresence>

      <details className="group mt-4 rounded-xl border border-line">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-medium text-green transition hover:bg-cream-2 [&::-webkit-details-marker]:hidden">
          See the exact message
          <span className="transition-transform duration-300 group-open:rotate-45" aria-hidden="true">
            +
          </span>
        </summary>
        <pre className="whitespace-pre-wrap break-words border-t border-line px-4 py-3 font-sans text-[13px] leading-relaxed text-muted">{message}</pre>
      </details>
    </div>
  )
}
