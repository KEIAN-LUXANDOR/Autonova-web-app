import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="shell flex min-h-[70vh] flex-col items-center justify-center text-center">
      <p className="font-display text-7xl text-champagne">404</p>
      <h1 className="mt-4 font-display text-3xl text-cloud">This road leads nowhere</h1>
      <p className="mt-3 text-mist">The page you're looking for has left the garage.</p>
      <Link to="/" className="btn-primary mt-8">Back Home</Link>
    </section>
  )
}