export default function StatCounter({ value, label }) {
  return (
    <div className="border-l border-champagne/40 pl-4">
      <p className="font-display text-3xl md:text-4xl text-champagne">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-widest text-mist">{label}</p>
    </div>
  )
}