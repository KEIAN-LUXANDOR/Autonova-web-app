import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'

export default function ServiceCard({ title, blurb, to }) {
  return (
    <Link to={to} className="group card relative flex h-64 flex-col justify-end overflow-hidden p-6 transition-colors hover:border-champagne/50">
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      <div className="relative">
        <h3 className="font-display text-2xl text-cloud">{title}</h3>
        <p className="mt-1 text-sm text-mist">{blurb}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm text-champagne">
          Explore <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </Link>
  )
}