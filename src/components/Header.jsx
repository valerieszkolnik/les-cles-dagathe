import { KeyRound, UserCog } from 'lucide-react'
import { BRAND_NAME } from '../constants'
import InstallAppButton from './InstallAppButton'

export default function Header({ onGuestAccess, onOwnerAccess }) {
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
            className="bg-gold hover:bg-gold/90 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
          >
            Estimer mes revenus
          </a>
        </div>
      </div>
    </header>
  )
}
