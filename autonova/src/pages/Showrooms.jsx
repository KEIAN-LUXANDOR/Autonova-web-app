import PageHeader from '../components/common/PageHeader.jsx'
import { showrooms } from '../data/showrooms.js'
import { FiMapPin } from 'react-icons/fi'

export default function Showrooms() {
  return (
    <>
      <PageHeader eyebrow="Come Visit" title="Our Showrooms"
        subtitle="Experience the collection in person across five cities." />
      <section className="shell py-16">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {showrooms.map((s) => (
            <a key={s.code} href={s.map} target="_blank" rel="noreferrer"
              className="card p-6 transition-colors hover:border-champagne/40">
              <p className="font-display text-lg text-champagne">{s.city}</p>
              <p className="mb-4 text-sm text-mist">{s.area}</p>
              <p className="flex items-start gap-2 text-sm leading-relaxed text-cloud">
                <FiMapPin className="mt-0.5 shrink-0 text-champagne" /> {s.address}
              </p>
            </a>
          ))}
        </div>
      </section>
    </>
  )
}