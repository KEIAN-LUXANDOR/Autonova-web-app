// import { useState, useEffect } from 'react'
// import { Link, NavLink } from 'react-router-dom'
// import { FiMenu, FiX, FiSearch } from 'react-icons/fi'
// import { primaryLinks, secondaryLinks, socialLinks } from '../../data/navLinks.js'
// import logo from '../../assets/autonova logo.png'

// export default function Navbar() {
//   const [open, setOpen] = useState(false)
//   const [scrolled, setScrolled] = useState(false)

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 20)
//     onScroll()
//     window.addEventListener('scroll', onScroll)
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])

//   useEffect(() => {
//     document.body.style.overflow = open ? 'hidden' : ''
//     return () => { document.body.style.overflow = '' }
//   }, [open])

//   return (
//     <header className={`sticky top-0 z-50 transition-colors duration-300 ${
//         scrolled ? 'bg-ink/90 backdrop-blur border-b border-white/5' : 'bg-transparent'
//       }`}>
//       <nav className="shell flex h-16 items-center justify-between md:h-20">
//         <Link to="/" className="flex items-center gap-2" aria-label="Autonova home">
//           {/* <img src="/images/logo-mark.svg" alt="" className="h-8 w-8" /> */}
//           <img src={logo} alt="Autonova logo" className="h-8 w-8" />
//           <span className="font-display text-xl tracking-wide text-cloud">
//             AUTO<span className="text-champagne">NOVA</span>
//           </span>
//         </Link>

//         <div className="flex items-center gap-4">
//           <button className="text-cloud transition-colors hover:text-champagne" aria-label="Search">
//             <FiSearch size={20} />
//           </button>
//           <button onClick={() => setOpen(true)}
//             className="flex items-center gap-2 text-cloud transition-colors hover:text-champagne" aria-label="Open menu">
//             <FiMenu size={22} />
//             <span className="hidden text-sm uppercase tracking-widest md:inline">Menu</span>
//           </button>
//         </div>
//       </nav>

//       <div className={`fixed inset-0 z-50 transition ${open ? 'visible' : 'invisible'}`} aria-hidden={!open}>
//         <div className={`absolute inset-0 bg-black/60 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
//           onClick={() => setOpen(false)} />
//         <aside className={`absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-coal p-8 transition-transform duration-300 ${
//             open ? 'translate-x-0' : 'translate-x-full'
//           }`}>
//           <div className="mb-8 flex items-center justify-between">
//             <span className="font-display text-lg text-cloud">Menu</span>
//             <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-cloud hover:text-champagne">
//               <FiX size={24} />
//             </button>
//           </div>

//           <ul className="space-y-1">
//             {primaryLinks.map((l) => (
//               <li key={l.label}>
//                 <NavLink to={l.to} onClick={() => setOpen(false)}
//                   className="block border-b border-white/5 py-3 font-display text-xl text-cloud transition-colors hover:text-champagne">
//                   {l.label}
//                 </NavLink>
//               </li>
//             ))}
//           </ul>

//           <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
//             {secondaryLinks.map((l) => (
//               <li key={l.label}>
//                 <NavLink to={l.to} onClick={() => setOpen(false)}
//                   className="text-sm text-mist transition-colors hover:text-champagne">
//                   {l.label}
//                 </NavLink>
//               </li>
//             ))}
//           </ul>

//           <div className="mt-10 flex gap-4">
//             {socialLinks.map((s) => (
//               <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
//                  className="text-xs uppercase tracking-widest text-mist hover:text-champagne">
//                 {s.label}
//               </a>
//             ))}
//           </div>
//         </aside>
//       </div>
//     </header>
//   )
// }

import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { FiMenu, FiX, FiSearch } from 'react-icons/fi'
import { primaryLinks, secondaryLinks, socialLinks } from '../../data/navLinks.js'
import { cars } from '../../data/cars.js'
import CarCard from '../cars/CarCard.jsx'
import logo from '../../assets/autonova logo.png'

export default function Navbar() {
  const [open, setOpen] = useState(false)              // menu drawer
  const [searchOpen, setSearchOpen] = useState(false)  // search panel
  const [query, setQuery] = useState('')               // search text
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // lock page scroll when menu OR search is open
  useEffect(() => {
    document.body.style.overflow = (open || searchOpen) ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open, searchOpen])

  // filter cars by name (make + model)
  const results = query.trim()
    ? cars.filter((c) =>
        `${c.make} ${c.model}`.toLowerCase().includes(query.trim().toLowerCase())
      )
    : []

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-ink/90 backdrop-blur border-b border-white/5' : 'bg-transparent'
      }`}>
      <nav className="shell flex h-16 items-center justify-between md:h-20">
        <Link to="/" className="flex items-center gap-2" aria-label="Autonova home">
          <img src={logo} alt="Autonova logo" className="h-8 w-8" />
          <span className="font-display text-xl tracking-wide text-cloud">
            AUTO<span className="text-champagne">NOVA</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <button onClick={() => setSearchOpen(true)}
            className="text-cloud transition-colors hover:text-champagne" aria-label="Search">
            <FiSearch size={20} />
          </button>
          <button onClick={() => setOpen(true)}
            className="text-cloud transition-colors hover:text-champagne" aria-label="Open menu">
            <FiMenu size={22} />
          </button>
        </div>
      </nav>

      {/* ---------- SEARCH PANEL ---------- */}
      <div className={`fixed inset-0 z-50 transition ${searchOpen ? 'visible' : 'invisible'}`} aria-hidden={!searchOpen}>
        <div className={`absolute inset-0 bg-black/70 transition-opacity ${searchOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => { setSearchOpen(false); setQuery('') }} />
        <div className={`absolute inset-x-0 top-0 max-h-full overflow-y-auto bg-coal p-6 transition-transform duration-300 md:p-10 ${
            searchOpen ? 'translate-y-0' : '-translate-y-full'
          }`}>
          <div className="shell">
            <div className="flex items-center justify-center gap-3">
              <FiSearch size={20} className="text-champagne" />
              <div className="flex w-full max-w-sm items-center gap-2 rounded-full border border-champagne/40 bg-champagne/5 px-5 py-2.5 transition-colors focus-within:border-champagne focus-within:bg-champagne/10">
                <input
                  autoFocus
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  className="w-full bg-transparent text-sm text-cloud placeholder:text-mist focus:outline-none"
                />
              </div>
              <button onClick={() => { setSearchOpen(false); setQuery('') }}
                aria-label="Close search" className="text-cloud hover:text-champagne">
                <FiX size={22} />
              </button>
            </div>

            <div className="mt-6">
              {query.trim() && results.length === 0 && (
                <p className="text-mist">No cars found for "{query}".</p>
              )}
              {results.length > 0 && (
                <>
                  <p className="mb-4 text-sm text-mist">{results.length} result(s)</p>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {results.map((car) => (
                      <div key={car.id} onClick={() => { setSearchOpen(false); setQuery('') }}>
                        <CarCard car={car} />
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- MENU DRAWER ---------- */}
      <div className={`fixed inset-0 z-50 transition ${open ? 'visible' : 'invisible'}`} aria-hidden={!open}>
        <div className={`absolute inset-0 bg-black/60 transition-opacity ${open ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setOpen(false)} />
        <aside className={`absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-coal p-8 transition-transform duration-300 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}>
          <div className="mb-8 flex items-center justify-between">
            <span className="font-display text-lg text-cloud">Menu</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="text-cloud hover:text-champagne">
              <FiX size={24} />
            </button>
          </div>

          <ul className="space-y-1">
            {primaryLinks.map((l) => (
              <li key={l.label}>
                <NavLink to={l.to} onClick={() => setOpen(false)}
                  className="block border-b border-white/5 py-2.5 font-display text-base text-cloud transition-colors hover:text-champagne">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {secondaryLinks.map((l) => (
              <li key={l.label}>
                <NavLink to={l.to} onClick={() => setOpen(false)}
                  className="text-sm text-mist transition-colors hover:text-champagne">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex gap-4">
            {socialLinks.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer"
                 className="text-xs uppercase tracking-widest text-mist hover:text-champagne">
                {s.label}
              </a>
            ))}
          </div>
        </aside>
      </div>
    </header>
  )
}