import Button from '../common/Button.jsx'
import StatCounter from '../ui/StatCounter.jsx'

const stats = [
  { value: '04', label: 'Landmark Luxury Projects' },
  { value: '15+', label: 'Multi-city Development Portfolio' },
  { value: '04', label: 'Iconic Destinations' },
  { value: '100%', label: 'Autonova-Level Precision' },
]

export default function RealtySection() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 md:py-28">
      <div className="absolute inset-0 opacity-40">
        <img src="/images/realty.jpg" alt="" className="h-full w-full object-cover"
          onError={(e) => { e.currentTarget.style.display = 'none' }} />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/40" />
      </div>
      <div className="shell relative">
        <p className="eyebrow mb-4">Autonova Realty</p>
        <h2 className="section-title max-w-2xl">
          Where luxury living meets <span className="text-champagne">unmatched craftsmanship</span>
        </h2>
        <p className="mt-6 max-w-xl text-mist">
          From India's iconic luxury automobile brand comes a new chapter in luxury living.
          The same precision, detail, and elegance — brought to landmark spaces across India.
        </p>
        <div className="mt-8"><Button to="/realty" withArrow>Discover Autonova Realty</Button></div>
        <div className="mt-14 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => <StatCounter key={s.label} {...s} />)}
        </div>
      </div>
    </section>
  )
}