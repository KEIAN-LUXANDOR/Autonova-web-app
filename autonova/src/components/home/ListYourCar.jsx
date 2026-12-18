import Button from '../common/Button.jsx'

export default function ListYourCar() {
  return (
    <section className="shell py-20 md:py-28">
      <div className="card relative overflow-hidden p-10 md:p-16">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-champagne/10 blur-3xl" />
        <div className="relative max-w-xl">
          <h2 className="section-title">List your car, effortlessly.</h2>
          <p className="mt-4 text-mist">
            A quick, transparent, and hassle-free listing process. Reach thousands of serious
            luxury buyers the moment you go live.
          </p>
          <div className="mt-8"><Button to="/sell-used-luxury-car" withArrow>List Your Car</Button></div>
        </div>
      </div>
    </section>
  )
}