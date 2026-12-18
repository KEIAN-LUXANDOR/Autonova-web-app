import { Link } from 'react-router-dom'
import { FiActivity, FiMapPin } from 'react-icons/fi'
import { BsFuelPump } from 'react-icons/bs'
import { formatPrice, formatKm, toSlug } from '../../utils/format.js'

export default function CarCard({ car }) {
  const to = `/used-luxury-cars/${toSlug(car)}`
  return (
    <Link to={to} className="group card block overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:border-champagne/40">
      <div className="relative aspect-[16/10] overflow-hidden bg-smoke">
        <img src={car.image} alt={`${car.make} ${car.model}`} loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => { e.currentTarget.src = '/images/car-placeholder.jpg' }} />
        <span className="absolute left-3 top-3 rounded-full bg-ink/80 px-3 py-1 text-[11px] font-medium text-champagne backdrop-blur">
          Reg. {car.year}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-display text-lg leading-snug text-cloud">{car.make} {car.model}</h3>
        <p className="mt-1 text-lg font-semibold text-champagne">{formatPrice(car.price)}</p>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/5 pt-3 text-[11px] text-mist">
          <Spec icon={<FiActivity />} value={formatKm(car.km)} />
          <Spec icon={<BsFuelPump />} value={car.fuel} />
          <Spec icon={<FiMapPin />} value={car.state} />
        </div>
      </div>
    </Link>
  )
}

function Spec({ icon, value }) {
  return (
    <span className="flex items-center gap-1">
      <span className="text-champagne/70">{icon}</span>
      <span className="truncate">{value}</span>
    </span>
  )
}