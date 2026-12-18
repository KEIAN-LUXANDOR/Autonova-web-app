import PageHeader from '../components/common/PageHeader.jsx'
import StatCounter from '../components/ui/StatCounter.jsx'

const stats = [
  { value: '1000+', label: 'Cars in Stock' },
  { value: '7600+', label: 'Happy Customers' },
  { value: '151', label: 'Quality Checkpoints' },
  { value: '05', label: 'Cities' },
]

export default function AboutUs() {
  return (
    <>
      <PageHeader eyebrow="Our Story" title="We live and breathe exotic cars"
        subtitle="Autonova began with a simple obsession: making the world's finest pre-owned cars accessible, trustworthy, and exciting to buy." />
      <section className="shell py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => <StatCounter key={s.label} {...s} />)}
        </div>
        <p className="mt-12 max-w-3xl text-mist">
          Every car in our collection passes a rigorous 151-point inspection before it earns the
          Autonova certification. From the first enquiry to the moment you drive away, our team is
          obsessed with getting the details right.
        </p>
      </section>
    </>
  )
}