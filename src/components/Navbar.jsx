import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const navItem = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition ${
      isActive ? 'text-white bg-trika-orange' : 'text-brand-900 hover:text-trika-orange'
    }`

  const close = () => setOpen(false)

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-white/60"
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo + titre */}
        <Link to="/" className="flex items-center gap-3" onClick={close}>
          <img
            src="/Trika_main.png"
            alt="Trika Énergie"
            className="h-16 w-16 rounded-full object-cover"
          />
          <div className="leading-tight">
            <p className="font-bold text-xl text-trika-navy">TRIKA ÉNERGIE</p>
            <p className="text-sm text-brand-900/70">PACA • Nice et alentours</p>
          </div>
        </Link>

        {/* Liens desktop */}
        <div className="hidden md:flex items-center gap-1">
          <NavLink className={navItem} to="/">Accueil</NavLink>
          <NavLink className={navItem} to="/services">Services</NavLink>
          <NavLink className={navItem} to="/realisations">Réalisations</NavLink>
          <NavLink className={navItem} to="/contact">Contact</NavLink>
        </div>

        {/* CTA téléphone (desktop uniquement) */}
        <a href="tel:+33764294368" className="btn hidden md:inline-flex">07&nbsp;64&nbsp;29&nbsp;43&nbsp;68</a>

        {/* Bouton burger (mobile) */}
        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-brand-900/15"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span className="sr-only">Menu</span>
          {/* Icône burger / close */}
          <svg
            className={`w-6 h-6 transition ${open ? 'hidden' : 'block'}`}
            viewBox="0 0 24 24" fill="none" stroke="currentColor"
          >
            <path strokeWidth="2" strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg
            className={`w-6 h-6 transition ${open ? 'block' : 'hidden'}`}
            viewBox="0 0 24 24" fill="none" stroke="currentColor"
          >
            <path strokeWidth="2" strokeLinecap="round" d="M6 6l12 12M18 6l-12 12" />
          </svg>
        </button>
      </nav>

      {/* Menu mobile déroulant */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t bg-white/95 backdrop-blur"
          >
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-2">
              <NavLink className={navItem} to="/" onClick={close}>Accueil</NavLink>
              <NavLink className={navItem} to="/services" onClick={close}>Services</NavLink>
              <NavLink className={navItem} to="/realisations" onClick={close}>Réalisations</NavLink>
              <NavLink className={navItem} to="/contact" onClick={close}>Contact</NavLink>

              {/* CTA téléphone visible en mobile */}
              <a
                href="tel:+33764294368"
                className="btn mt-2"
                onClick={close}
              >
                07&nbsp;64&nbsp;29&nbsp;43&nbsp;68
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
