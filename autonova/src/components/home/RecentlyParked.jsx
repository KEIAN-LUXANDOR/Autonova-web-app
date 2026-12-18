import Button from '../common/Button.jsx'
import SectionHeading from '../common/SectionHeading.jsx'
import CarCarousel from '../cars/CarCarousel.jsx'
import { useCars } from '../../hooks/useCars.js'

export default function RecentlyParked() {
  const { data: cars = [], isLoading } = useCars()
  return (
    <section className="shell py-20 md:py-28">
      <SectionHeading eyebrow="Fresh Arrivals" title="Recently Parked"
        action={<Button to="/collection" variant="ghost" withArrow>All Collection</Button>}
        className="mb-10" />
      {isLoading ? <p className="text-mist">Loading inventory…</p> : <CarCarousel cars={cars} />}
    </section>
  )
}