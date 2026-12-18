export default function SectionHeading({ eyebrow, title, action, className = '' }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="section-title max-w-2xl">{title}</h2>
      </div>
      {action}
    </div>
  )
}