import SectionHeading from '../common/SectionHeading.jsx'
import ServiceCard from '../ui/ServiceCard.jsx'
import { services } from '../../data/services.js'

export default function ElevateRide() {
  return (
    <section className="bg-coal py-20 md:py-28">
      <div className="shell">
        <SectionHeading eyebrow="Beyond the Purchase" title="Elevate your Ride" className="mb-10" />
        <p className="mb-10 max-w-xl text-mist">
          At Autonova, we do everything related to cars. Take yours to the next level with us.
        </p>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.title} {...s} />)}
        </div>
      </div>
    </section>
  )
}