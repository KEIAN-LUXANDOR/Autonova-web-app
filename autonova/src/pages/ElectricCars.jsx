import PageHeader from '../components/common/PageHeader.jsx'
import CarCard from '../components/cars/CarCard.jsx'
import { useCars } from '../hooks/useCars.js'

export default function ElectricCars() {
  const { data: cars = [], isLoading } = useCars({ electric: true })
  return (
    <>
      <PageHeader eyebrow="Zero Emission" title="Electric Luxury Cars"
        subtitle="The future, pre-owned. Certified electric supercars ready to drive home." />
      <section className="shell py-16">
        {isLoading ? <p className="text-mist">Loading cars…</p> : cars.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cars.map((car) => <CarCard key={car.id} car={car} />)}
          </div>
        ) : <p className="text-mist">No electric cars in stock right now. Check back soon.</p>}
      </section>
    </>
  )
}