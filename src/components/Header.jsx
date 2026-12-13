import { useEffect, useState } from 'react'
import Logo from './Logo'

const links = [
  ['Build a bouquet', '#build'],
  ['Our work', '#gallery'],
  ['How to order', '#order'],
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled ? 'bg-cream/85 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md' : 'bg-cream/0'
      }`}
    >
      <nav className="wrap flex h-16 items-center justify-between sm:h-[72px]">
        <a href="#top" aria-label="Sky Flowers, back to top" className="rounded-full transition-opacity hover:opacity-80">
          <Logo />
        </a>
        <div className="hidden items-center gap-8 text-sm text-muted md:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="group relative py-1 transition-colors hover:text-green">
              {label}
              <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-coral transition-transform duration-300 ease-out-soft group-hover:scale-x-100" />
            </a>
          ))}
        </div>
        <a href="#build" className="btn btn-primary min-h-10 px-5 text-sm">
          Order
        </a>
      </nav>
    </header>
  )
}
