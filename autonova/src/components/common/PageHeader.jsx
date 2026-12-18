export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="border-b border-white/5 bg-coal pt-28 pb-16">
      <div className="shell">
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h1 className="font-display text-4xl text-cloud md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-mist">{subtitle}</p>}
      </div>
    </section>
  )
}