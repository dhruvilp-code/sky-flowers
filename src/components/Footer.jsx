import Logo from './Logo'
import { shop, SHOP_NUMBER_DISPLAY } from '../data/site'
import { smsLink, waLink } from '../lib/whatsapp'

export default function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-10 md:pb-12">
      <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-muted">{shop.tagline}. Ordered by text, delivered to their door.</p>
        </div>
        <div className="flex flex-col gap-1 text-sm text-muted sm:items-end">
          <a href={smsLink()} className="font-medium text-green underline-offset-4 hover:underline">
            Text us: {SHOP_NUMBER_DISPLAY}
          </a>
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="text-green underline-offset-4 hover:underline">
            Or message us on WhatsApp
          </a>
          <span>{shop.credit}</span>
        </div>
      </div>
    </footer>
  )
}
