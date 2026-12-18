import { useState } from 'react'
import { faqs } from '../data/faqs.js'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  return (
    <section className="bg-coal">
      <div className="shell py-20">
        <p className="mb-3 text-xs uppercase tracking-widest text-champagne">Help Center</p>
        <h1 className="mb-12 font-display text-4xl text-cloud md:text-5xl">
          Frequently Asked Questions
        </h1>

        <div className="mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={index} className="overflow-hidden rounded-xl border border-white/10">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-white/5"
                >
                  <span className="text-sm font-medium text-cloud md:text-base">{faq.question}</span>
                  <span className="text-lg text-champagne">{isOpen ? '−' : '+'}</span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm leading-relaxed text-mist">{faq.answer}</div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}