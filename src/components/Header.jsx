import { useState } from 'react'
import { KeyRound, Menu, UserCog, X } from 'lucide-react'
import { BRAND_NAME } from '../constants'
import InstallAppButton from './InstallAppButton'

const MOBILE_LINKS = [
  { href: '#collection', label: 'Collection' },
  { href: '#services-vip', label: 'Services VIP' },
  { href: '#niveaux', label: '3 Niveaux' },
  { href: '#simulateur', label: 'Simulateur' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header({ onGuestAccess, onOwnerAccess }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-linen/90 backdrop-blur-sm border-b border-midnight/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-serif text-lg md:text-xl text-midnight tracking-wide">
          {BRAND_NAME}
        </span>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-midnight/80">
          <a href="#services" className="hover:text-midnight transition-colors">
            Services
          </a>
          <a href="#app" className="hover:text-midnight transition-colors">
            L'App
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onGuestAccess}
            className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-midnight/50 hover:text-midnight/80 transition-colors"
          >
            <KeyRound size={14} />
            Accès Voyageur
          </button>

          <button
            type="button"
            onClick={onOwnerAccess}
            className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-midnight/50 hover:text-midnight/80 transition-colors"
          >
            <UserCog size={14} />
            Accès Propriétaire
          </button>

          <InstallAppButton />

          <a
            href="#simulateur"
            className="hidden sm:inline-block bg-gold hover:bg-gold/90 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
          >
            Estimer mes revenus
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
            className="md:hidden flex items-center justify-center w-9 h-9 rounded-full text-midnight/70 hover:text-midnight hover:bg-midnight/5 transition-colors"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-midnight/10 bg-linen/95 backdrop-blur-sm">
          <nav className="max-w-6xl mx-auto px-6 py-4 flex flex-col">
            {MOBILE_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="py-3 text-sm font-medium text-midnight/80 border-b border-midnight/5 last:border-b-0"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#simulateur"
              onClick={() => setMenuOpen(false)}
              className="mt-4 bg-gold hover:bg-gold/90 text-white text-sm font-semibold px-5 py-2.5 rounded-full text-center transition-colors shadow-sm"
            >
              Estimer mes revenus
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
