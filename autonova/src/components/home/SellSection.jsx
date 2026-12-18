import Button from '../common/Button.jsx'
import { FiClock, FiCheckCircle } from 'react-icons/fi'
import { sellUsps } from '../../data/services.js'

export default function SellSection() {
  return (
    <section className="bg-coal py-20 md:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <img src="/images/sell.jpg" alt="Sell your luxury car with Autonova"
            className="w-full rounded-2xl object-cover"
            onError={(e) => { e.currentTarget.style.display = 'none' }} />
        </div>
        <div className="order-1 lg:order-2">
          <p className="eyebrow mb-4">Planning to Sell?</p>
          <h2 className="section-title">
            Best offer in <span className="inline-flex items-center gap-2 text-champagne"><FiClock /> 29 minutes</span>
          </h2>
          <p className="mt-6 max-w-md text-mist">
            Accelerate your selling journey with our 29-minute car-selling magic. Transform your
            car into cash in record time — completely hassle-free.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4">
            {sellUsps.map((u) => (
              <li key={u.label} className="flex items-start gap-2 text-sm text-cloud">
                <FiCheckCircle className="mt-0.5 shrink-0 text-champagne" />{u.label}
              </li>
            ))}
          </ul>
          <div className="mt-8"><Button to="/sell-used-luxury-car" withArrow>Get Your Offer</Button></div>
        </div>
      </div>
    </section>
  )
}