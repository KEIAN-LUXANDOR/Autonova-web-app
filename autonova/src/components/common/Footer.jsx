import { Link } from 'react-router-dom'
import { FaFacebookF, FaInstagram, FaYoutube, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { showrooms } from '../../data/showrooms.js'

const worldLinks = [
  { label: 'About Us', to: '/about-us' },
  { label: 'Why Us', to: '/why-us' },
  { label: 'Contact Us', to: '/contact-us' },
  { label: 'Showrooms', to: '/showrooms' },
  { label: 'Autonova Realty', to: '/realty' },
]

const generalLinks = [
  { label: 'FAQ', to: '/faq' },
  { label: 'Blogs', to: '/' },
  { label: 'Insurance', to: '/' },
  { label: 'Modifications', to: '/modifications' },
  { label: 'Car Detailing', to: '/car-detailing' },
  { label: 'Car Servicing', to: '/services' },
]

const phones = [
  { label: 'Buy Car', number: '+91 8805109999' },
  { label: 'Sell Your Car', number: '+91 8805109999' },
  { label: 'Detailing & Mods', number: '+91 9665621383' },
  { label: 'Servicing', number: '+91 9665621383' },
]

const socials = [
  { Icon: FaFacebookF, href: 'https://facebook.com', label: 'Facebook' },
  { Icon: FaXTwitter, href: 'https://x.com', label: 'X' },
  { Icon: FaLinkedinIn, href: 'https://linkedin.com', label: 'LinkedIn' },
  { Icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
  { Icon: FaYoutube, href: 'https://youtube.com', label: 'YouTube' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-coal">
      <div className="shell py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <FooterCol title="Autonova World" links={worldLinks} />
          <FooterCol title="General" links={generalLinks} />

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-widest text-champagne">Talk to Us</h4>
            <ul className="space-y-3">
              {phones.map((p) => (
                <li key={p.label}>
                  <p className="text-xs text-mist">{p.label}</p>
                  <a href={`tel:${p.number.replace(/\s/g, '')}`} className="text-sm text-cloud hover:text-champagne">
                    {p.number}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs uppercase tracking-widest text-champagne">Our Showrooms</h4>
            <ul className="space-y-3">
              {showrooms.slice(0, 3).map((s) => (
                <li key={s.code}>
                  <a href={s.map} target="_blank" rel="noreferrer" className="group block">
                    <p className="text-sm font-medium text-cloud group-hover:text-champagne">{s.city}</p>
                    <p className="text-xs leading-relaxed text-mist">{s.address}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-white/5 pt-8 md:flex-row md:items-center md:justify-between">
          <Link to="/" className="font-display text-xl text-cloud">
            AUTO<span className="text-champagne">NOVA</span>
          </Link>
          <div className="flex gap-3">
            {socials.map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}
                 className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-mist transition-colors hover:border-champagne hover:text-champagne">
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-xs text-mist md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Autonova. All rights reserved.</p>
          <div className="flex gap-5">
            <Link to="/" className="hover:text-champagne">Privacy Policy</Link>
            <Link to="/" className="hover:text-champagne">Terms of Use</Link>
            <Link to="/" className="hover:text-champagne">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterCol({ title, links }) {
  return (
    <div>
      <h4 className="mb-4 text-xs uppercase tracking-widest text-champagne">{title}</h4>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.label}>
            <Link to={l.to} className="text-sm text-mist transition-colors hover:text-champagne">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}