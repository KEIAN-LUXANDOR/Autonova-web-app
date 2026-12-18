import { useParams, Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getCarById } from '../services/carService.js'
import { formatPrice, formatKm } from '../utils/format.js'

export default function CarDetail() {
  const { slug } = useParams()
  const id = slug?.match(/-(\d+)-detail-page$/)?.[1]
  const { data: car, isLoading } = useQuery({
    queryKey: ['car', id], queryFn: () => getCarById(id), enabled: !!id,
  })

  if (isLoading) return <div className="shell py-32 text-mist">Loading…</div>
  if (!car) return (
    <div className="shell py-32 text-center">
      <p className="text-mist">We couldn't find that car.</p>
      <Link to="/collection" className="mt-4 inline-block text-champagne">Back to collection</Link>
    </div>
  )

  const specs = [
    ['Registration Year', car.year],
    ['Kilometers Driven', formatKm(car.km)],
    ['Fuel Type', car.fuel],
    ['Registration State', car.state],
  ]

  return (
    <section className="shell py-28">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-smoke">
          <img src={car.image} alt={`${car.make} ${car.model}`} className="w-full object-cover"
            onError={(e) => { e.currentTarget.src = '/images/car-placeholder.jpg' }} />
        </div>
        <div>
          <p className="eyebrow mb-3">Reg. {car.year}</p>
          <h1 className="font-display text-4xl text-cloud">{car.make} {car.model}</h1>
          <p className="mt-3 text-3xl font-semibold text-champagne">{formatPrice(car.price)}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {specs.map(([label, value]) => (
              <div key={label} className="card p-4">
                <dt className="text-xs uppercase tracking-widest text-mist">{label}</dt>
                <dd className="mt-1 text-cloud">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex gap-4">
            <a href="tel:+919000000001" className="btn-primary">Enquire Now</a>
            <Link to="/collection" className="btn-ghost">Back to Collection</Link>
          </div>
        </div>
      </div>
    </section>
  )
}