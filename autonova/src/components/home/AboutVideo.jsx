import Button from '../common/Button.jsx'

export default function AboutVideo() {
  return (
    <section className="relative flex min-h-[70vh] items-center overflow-hidden py-20">
      <div className="absolute inset-0">
        <video className="h-full w-full object-cover" autoPlay muted loop playsInline
          poster="/images/about-poster.jpg">
          <source src="/videos/showcase.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-ink/70" />
      </div>
      <div className="shell relative text-center">
        <p className="eyebrow mb-4">Let's keep it simple</p>
        <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight text-cloud md:text-6xl">
          We are the best when it comes to <span className="text-champagne">exotic cars</span>
        </h2>
        <div className="mt-8 flex justify-center"><Button to="/about-us" withArrow>About Us</Button></div>
      </div>
    </section>
  )
}