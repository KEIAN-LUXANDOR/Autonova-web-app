import PageHeader from '../components/common/PageHeader.jsx'
import FeatureGrid from '../components/common/FeatureGrid.jsx'

const items = [
  { title: 'Performance Upgrades', text: 'ECU tuning, exhaust systems and forced-induction builds.' },
  { title: 'Styling & Body Kits', text: 'Bespoke aero, widebody and interior customisation.' },
  { title: 'Wheels & Suspension', text: 'Forged wheels and coilover setups tailored to you.' },
]

export default function Modifications() {
  return (
    <>
      <PageHeader eyebrow="Modification & Upgrade" title="Make It Yours"
        subtitle="Take your car to the next level with bespoke performance and styling upgrades." />
      <section className="shell py-16"><FeatureGrid items={items} /></section>
    </>
  )
}