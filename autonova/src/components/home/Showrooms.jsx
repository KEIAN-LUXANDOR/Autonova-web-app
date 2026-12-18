import { Link } from 'react-router-dom'
import { FiArrowUpRight } from 'react-icons/fi'
import SectionHeading from '../common/SectionHeading.jsx'
import { showrooms } from '../../data/showrooms.js'

export default function Showrooms() {
  return (
    <section className="shell py-20 md:py-28">
      <SectionHeading eyebrow="Come Visit" title="Our Showrooms" className="mb-6" />
      <p className="mb-10 max-w-2xl text-mist">
        Explore our fascinating collection of supercars in person. Our showrooms span five
        of India's most vibrant cities — with more on the way.
      </p>
      <ul className="divide-y divide-white/5 border-y border-white/5">
        {showrooms.map((s) => (
          <li key={s.code}>
            <Link to="/showrooms" className="group flex items-center justify-between py-5">
              <div className="flex items-center gap-5">
                <span className="w-12 font-display text-lg text-champagne">{s.code}</span>
                <div>
                  <p className="text-lg text-cloud group-hover:text-champagne">{s.city}</p>
                  <p className="text-sm text-mist">{s.area}</p>
                </div>
              </div>
              <FiArrowUpRight className="text-mist transition-all group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-champagne" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}