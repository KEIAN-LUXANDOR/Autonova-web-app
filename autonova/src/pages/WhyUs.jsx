const reasons = [
  {
    title: 'Every Car Inspected',
    text: 'Each car passes a detailed multi-point inspection — engine, transmission, electricals, interiors, and exteriors — before it is listed. You buy with confidence.',
  },
  {
    title: 'Best Offer in 29 Minutes',
    text: 'Selling with us is fast and fair. Get your best outright, market-linked offer in just 29 minutes — no haggling, no hassle.',
  },
  {
    title: 'Complete Paperwork Handled',
    text: 'We take care of RC transfer, ownership updation, and all documentation, so buying or selling stays smooth and stress-free.',
  },
  {
    title: 'Financing Made Easy',
    text: 'Get guidance on car loans and EMI options through our partner lenders, tailored to your budget.',
  },
  {
    title: 'In-House Detailing, Mods & Servicing',
    text: 'Our own team preps and maintains every car with professional detailing, modifications, and servicing.',
  },
  {
    title: 'Transparent, Local & Trusted',
    text: 'Honest market-linked pricing and a physical Ratnagiri showroom where you can see cars in person and meet the team.',
  },
]

export default function WhyUs() {
  return (
    <section className="bg-coal">
      <div className="shell py-20">
        <p className="mb-3 text-xs uppercase tracking-widest text-champagne">Why Autonova</p>
        <h1 className="mb-6 font-display text-4xl text-cloud md:text-5xl">
          Why Choose Us
        </h1>
        <p className="mb-14 max-w-2xl text-sm leading-relaxed text-mist md:text-base">
          Buying or selling a pre-owned luxury car should feel effortless. Here is what
          makes Autonova different.
        </p>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reasons.map((r) => (
            <div
              key={r.title}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:border-champagne/40"
            >
              <h3 className="mb-3 font-display text-xl text-cloud">{r.title}</h3>
              <p className="text-sm leading-relaxed text-mist">{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}