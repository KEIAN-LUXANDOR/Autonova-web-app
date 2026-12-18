import PageHeader from '../components/common/PageHeader.jsx'
import StatCounter from '../components/ui/StatCounter.jsx'

const stats = [
  { value: '04', label: 'Landmark Projects' },
  { value: '15+', label: 'Development Portfolio' },
  { value: '04', label: 'Iconic Destinations' },
  { value: '100%', label: 'Autonova Precision' },
]

export default function Realty() {
  return (
    <>
      <PageHeader eyebrow="Autonova Realty" title="Luxury Living, Engineered"
        subtitle="The same precision and elegance that define our cars — brought to landmark spaces across India." />
      <section className="shell py-16">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => <StatCounter key={s.label} {...s} />)}
        </div>
      </section>
    </>
  )
}