import Reveal from './Reveal'
import { MessageIcon } from './Icons'
import { copy, shop, SHOP_NUMBER_DISPLAY } from '../data/site'
import { smsLink, waLink } from '../lib/whatsapp'

export default function HowToOrder() {
  return (
    <section id="order" className="pb-16 md:pb-24" aria-labelledby="order-title">
      <div className="wrap">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-green px-5 py-10 text-cream sm:px-10 md:py-14">
          <div aria-hidden="true" className="absolute -right-24 -top-24 size-72 rounded-full bg-green-2/60 blur-3xl" />
          <div className="relative">
            <h2 id="order-title" className="max-w-lg text-3xl font-semibold text-cream md:text-4xl">
              {copy.how.title}
            </h2>
            <p className="mt-3 max-w-xl text-[#cfe0d5]">{copy.how.body}</p>
            <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {copy.how.steps.map((s, i) => (
                <Reveal as="li" key={s.title} delay={i * 0.07} className="rounded-2xl bg-white/[0.07] p-5 ring-1 ring-white/10 transition duration-300 hover:bg-white/[0.11]">
                  <span className="mb-3 grid size-8 place-items-center rounded-full bg-peach font-serif font-semibold text-green">{i + 1}</span>
                  <h3 className="font-sans text-base font-semibold text-cream">{s.title}</h3>
                  <p className="mt-1 text-sm text-[#d6e4db]">{s.body}</p>
                </Reveal>
              ))}
            </ol>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#build" className="btn bg-cream text-green hover:bg-white">
                Build a bouquet
              </a>
              <a href={smsLink(`Hi ${shop.name}! I'd like to order a bouquet.`)} className="btn border-[1.5px] border-cream/40 text-cream hover:border-cream hover:bg-white/10">
                <MessageIcon /> Just text us
              </a>
            </div>
            <p className="mt-4 text-sm text-[#cfe0d5]">
              Text <a href={smsLink()} className="font-medium text-cream whitespace-nowrap">{SHOP_NUMBER_DISPLAY}</a>, or{' '}
              <a href={waLink(`Hi ${shop.name}! I'd like to order a bouquet.`)} target="_blank" rel="noopener noreferrer" className="font-medium text-cream underline underline-offset-2 hover:no-underline">
                message us on WhatsApp
              </a>
              .
            </p>
          </div>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {copy.notes.map((n, i) => (
            <Reveal key={n.title} delay={i * 0.08} className={`rounded-[1.5rem] p-6 sm:p-8 ${i ? 'bg-sage' : 'bg-blush'}`}>
              <h3 className="text-2xl font-semibold">{n.title}</h3>
              <p className="mt-2 text-[#5d4a45]">{n.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
