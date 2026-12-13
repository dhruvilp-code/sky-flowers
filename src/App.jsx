import Header from './components/Header'
import Hero from './components/Hero'
import Builder from './components/Builder'
import Gallery from './components/Gallery'
import HowToOrder from './components/HowToOrder'
import Footer from './components/Footer'
import StickyCTA from './components/StickyCTA'
import { copy } from './data/site'

export default function App() {
  return (
    <>
      <a href="#build" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-green focus:px-4 focus:py-2 focus:text-cream">
        Skip to the bouquet builder
      </a>
      <div className="bg-green px-4 py-2 text-center text-[13px] tracking-wide text-cream/95">{copy.promo}</div>
      <Header />
      <main>
        <Hero />
        <Builder />
        <Gallery />
        <HowToOrder />
      </main>
      <Footer />
      <StickyCTA />
    </>
  )
}
