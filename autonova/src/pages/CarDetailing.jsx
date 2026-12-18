import PageHeader from '../components/common/PageHeader.jsx'
import FeatureGrid from '../components/common/FeatureGrid.jsx'

const items = [
  { title: 'Paint Correction', text: 'Multi-stage machine polishing to restore a flawless finish.' },
  { title: 'Ceramic Coating', text: 'Long-lasting gloss and protection against the elements.' },
  { title: 'Paint Protection Film', text: 'Self-healing PPF to guard against chips and scratches.' },
]

export default function CarDetailing() {
  return (
    <>
      <PageHeader eyebrow="Car Detailing" title="Showroom Shine, Always"
        subtitle="Paint correction, ceramic coating and PPF by specialist hands." />
      <section className="shell py-16"><FeatureGrid items={items} /></section>
    </>
  )
}