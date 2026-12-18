export function formatPrice(value) {
  if (value == null) return '—'
  return '₹ ' + value.toLocaleString('en-IN')
}

export function formatKm(value) {
  if (value == null) return '—'
  return value.toLocaleString('en-IN') + ' km'
}

export function toSlug(car) {
  const base = `${car.make}-${car.model}`.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return `${base}-${car.id}-detail-page`
}