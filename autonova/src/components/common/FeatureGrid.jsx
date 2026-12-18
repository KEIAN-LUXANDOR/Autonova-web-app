export default function FeatureGrid({ items }) {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {items.map((it) => (
        <div key={it.title} className="card p-6">
          <h3 className="font-display text-xl text-cloud">{it.title}</h3>
          <p className="mt-2 text-sm text-mist">{it.text}</p>
        </div>
      ))}
    </div>
  )
}