import { useSearchParams } from 'react-router-dom'
import PageHeader from '../components/common/PageHeader.jsx'
import CarCard from '../components/cars/CarCard.jsx'
import { useCars } from '../hooks/useCars.js'

export default function Collection() {
  const [params] = useSearchParams()
  const isDemo = params.get('demo') === '1'
  const { data: cars = [], isLoading } = useCars()
  return (
    <>
      <PageHeader eyebrow="Inventory" title={isDemo ? 'Demo Cars' : 'Explore Collection'}
        subtitle="Every car is inspected across 151 checkpoints and certified before it reaches you." />
      <section className="shell py-16">
        {isLoading ? <p className="text-mist">Loading cars…</p> : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {cars.map((car) => <CarCard key={car.id} car={car} />)}
          </div>
        )}
      </section>
    </>
  )
}