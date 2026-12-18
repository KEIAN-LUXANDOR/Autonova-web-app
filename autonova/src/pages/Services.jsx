import PageHeader from '../components/common/PageHeader.jsx'
import FeatureGrid from '../components/common/FeatureGrid.jsx'

const items = [
  { title: 'Multi-Brand Expertise', text: 'Trained technicians for every marque, from Mercedes to Lamborghini.' },
  { title: 'Genuine Parts', text: 'Only OEM and approved parts, backed by warranty.' },
  { title: 'Transparent Pricing', text: 'Detailed estimates before any work begins. No surprises.' },
]

export default function Services() {
  return (
    <>
      <PageHeader eyebrow="Car Servicing" title="Service Centre"
        subtitle="Factory-grade servicing to keep your machine performing at its peak." />
      <section className="shell py-16"><FeatureGrid items={items} /></section>
    </>
  )
}