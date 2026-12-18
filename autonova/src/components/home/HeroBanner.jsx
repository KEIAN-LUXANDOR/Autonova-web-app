import Button from '../common/Button.jsx'
// import hero from '../../assets/hero.png'
import hero from '../../assets/rangerover.jpg'

const quickLinks = [
  { label: 'Car Service', to: '/services' },
  { label: 'Autonova Realty', to: '/realty' },
  { label: 'Modifications', to: '/modifications' },
  { label: 'Demo Cars', to: '/collection?demo=1' },
  { label: 'Electric Cars', to: '/buy-used-luxury-electric-cars' },
  { label: 'Sell Your Car', to: '/sell-used-luxury-car' },
]

export default function HeroBanner() {
  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden">
      <div className="absolute inset-0">
        <img src={hero} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/50 to-ink" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 to-transparent" />
      </div>

      <div className="shell relative z-10 py-24">
        <p className="eyebrow mb-4">Certified Pre-Owned Luxury</p>
        <h1 className="font-display text-5xl leading-[1.05] text-cloud md:text-7xl">
          Supercars for <br /><span className="text-champagne">Superstars</span>
        </h1>
        <p className="mt-6 max-w-lg text-base text-mist">
          Discover a hand-picked collection of the world's finest pre-owned automobiles —
          each one inspected, certified, and ready to be driven home.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button to="/collection" withArrow>Explore Collection</Button>
          <Button to="/sell-used-luxury-car" variant="ghost" withArrow>Sell Your Car</Button>
        </div>
        <div className="mt-14 flex flex-wrap gap-3">
          {quickLinks.map((q) => (
            <Button key={q.label} to={q.to} variant="ghost"
              className="!px-4 !py-2 !text-xs !uppercase !tracking-widest">
              {q.label}
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}