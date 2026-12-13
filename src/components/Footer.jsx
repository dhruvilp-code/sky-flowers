import Logo from './Logo'
import { shop } from '../data/site'
import { waLink } from '../lib/whatsapp'

export default function Footer() {
  return (
    <footer className="border-t border-line pb-28 pt-10 md:pb-12">
      <div className="wrap flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <Logo />
          <p className="mt-2 text-sm text-muted">{shop.tagline}. Ordered on WhatsApp, delivered to their door.</p>
        </div>
        <div className="flex flex-col gap-1 text-sm text-muted sm:items-end">
          <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-medium text-green underline-offset-4 hover:underline">
            Message us on WhatsApp
          </a>
          <span>{shop.credit}</span>
        </div>
      </div>
    </footer>
  )
}
