import { useState } from 'react'
import emailjs from '@emailjs/browser'
import PageHeader from '../components/common/PageHeader.jsx'
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi'

export default function ContactUs() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', subject: 'General Inquiry', message: '',
  })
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
      'template_k5f189o',     // Contact Template ID
      {
        name: form.name,
        email: form.email,
        phone: form.phone,
        subject: form.subject,
        message: form.message,
      },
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
      <PageHeader eyebrow="Get in Touch" title="Contact Us"
        subtitle="We'd love to hear from you. Reach the right team directly." />

      <section className="shell py-16">
        <div className="grid gap-8 lg:grid-cols-2">

          {/* ---------- LEFT: INFO CARDS (stacked) ---------- */}
          <div className="flex h-full flex-col justify-between gap-4">
            <Info icon={<FiPhone />} title="Call" value="+91 8805109999" href="tel:+918805109999" />
            <Info icon={<FiMail />} title="Email" value="autonova9898@gmail.com" href="mailto:autonova9898@gmail.com" />
            <Info icon={<FiMapPin />} title="Head Office" value="Sawarde Nayara Petrol Pump, Chiplun, Ratnagiri, Maharashtra - 415606" />
          </div>

          {/* ---------- RIGHT: CONTACT FORM ---------- */}
          <div className="card p-5">
            {sent ? (
              <div className="text-center">
                <h2 className="font-display text-2xl text-champagne">Message sent</h2>
                <p className="mt-3 text-mist">Thanks for reaching out. Our team will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Name" name="name" value={form.name} onChange={update} />
                  <Field label="Email" name="email" type="email" value={form.email} onChange={update} />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Mobile Number" name="phone" type="tel" value={form.phone} onChange={update} />
                  <label className="block">
                    <span className="mb-2 block text-xs uppercase tracking-widest text-mist">Subject</span>
                    <select name="subject" value={form.subject} onChange={update}
                      className="w-full rounded-lg border border-white/10 bg-ink px-4 py-2 text-cloud outline-none focus:border-champagne">
                      <option>General Inquiry</option>
                      <option>Buy a Car</option>
                      <option>Sell a Car</option>
                      <option>Service</option>
                    </select>
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block text-xs uppercase tracking-widest text-mist">Message</span>
                  <textarea required name="message" rows="3" value={form.message} onChange={update}
                    className="w-full rounded-lg border border-white/10 bg-ink px-4 py-2 text-cloud outline-none focus:border-champagne" />
                </label>
                {error && <p className="text-sm text-red-400">{error}</p>}
                <button type="submit" disabled={sending}
                  className="btn-primary w-full justify-center disabled:opacity-60">
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </>
  )
}

function Info({ icon, title, value, href }) {
  const content = (
    <div className="card h-full border border-transparent p-4 transition-colors duration-300 hover:border-champagne">
      <span className="text-champagne">{icon}</span>
      <p className="mt-3 text-xs uppercase tracking-widest text-mist">{title}</p>
      <p className="mt-1 text-cloud">{value}</p>
       
    </div>
  )
  return href ? <a href={href} className="block h-full transition-transform hover:-translate-y-1">{content}</a> : content
}

function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs uppercase tracking-widest text-mist">{label}</span>
      <input required {...props}
        className="w-full rounded-lg border border-white/10 bg-ink px-4 py-2 text-cloud outline-none focus:border-champagne" />
    </label>
  )
}