
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import PageHeader from '../components/common/PageHeader.jsx'

export default function SellCar() {
  const [form, setForm] = useState({ name: '', phone: '', car: '' })
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = (e) => {
    e.preventDefault()
    setSending(true)
    setError('')

    emailjs.send(
      'service_ij8r5sf',      // Service ID
      'template_isqz3sz',     // Template ID
      { name: form.name, phone: form.phone, car: form.car },
      'TZkoXE4dDCLNjQtYc'     // Public Key
    )
      .then(() => { setSent(true); setSending(false) })
      .catch((err) => {
        console.error(err)
        setError('Something went wrong. Please try again.')
        setSending(false)
      })
  }

  return (
    <>
      <PageHeader eyebrow="29-Minute Magic" title="Sell Your Luxury Car"
        subtitle="Get your best outright offer in 29 minutes. No haggling, no hassle." />
      <section className="shell py-16">
        <div className="mx-auto max-w-lg card p-8">
          {sent ? (
            <div className="text-center">
              <h2 className="font-display text-2xl text-champagne">Request received</h2>
              <p className="mt-3 text-mist">Our team will call you shortly with your offer.</p>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <Field label="Your Name" name="name" value={form.name} onChange={update} />
              <Field label="Phone Number" name="phone" type="tel" value={form.phone} onChange={update} />
              <Field label="Car (Make & Model)" name="car" value={form.car} onChange={update} />
              {error && <p className="text-sm text-red-400">{error}</p>}
              <button type="submit" disabled={sending}
                className="btn-primary w-full justify-center disabled:opacity-60">
                {sending ? 'Sending...' : 'Get My Offer'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}

function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-widest text-mist">{label}</span>
      <input required {...props}
        className="w-full rounded-lg border border-white/10 bg-ink px-4 py-3 text-cloud outline-none focus:border-champagne" />
    </label>
  )
}