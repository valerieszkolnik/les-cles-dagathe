import { useState } from 'react'
import { KeyRound, Menu, UserCog, X } from 'lucide-react'
import { BRAND_NAME } from '../constants'
import { useLanguage, SUPPORTED_LANGUAGES } from '../i18n/LanguageContext'
import InstallAppButton from './InstallAppButton'

function LanguageSwitcher({ className = '' }) {
  const { lang, setLang } = useLanguage()

  return (
    <div
      className={`flex items-center text-[11px] font-semibold tracking-wide text-midnight/40 ${className}`}
    >
      {SUPPORTED_LANGUAGES.map((code, index) => (
        <span key={code} className="flex items-center">
          {index > 0 && <span className="mx-1.5 text-midnight/20">|</span>}
          <button
            type="button"
            onClick={() => setLang(code)}
            className={`uppercase transition-colors ${
              lang === code ? 'text-midnight' : 'hover:text-midnight/70'
            }`}
          >
            {code}
          </button>
        </span>
      ))}
    </div>
  )
}

export default function Header({ onGuestAccess, onOwnerAccess }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const { t } = useLanguage()

  const mobileLinks = [
    { href: '#collection', label: t('nav.menuCollection') },
    { href: '#services-vip', label: t('nav.menuServicesVip') },
    { href: '#niveaux', label: t('nav.menuNiveaux') },
    { href: '#simulateur', label: t('nav.menuSimulateur') },
    { href: '#faq', label: t('nav.menuFaq') },
  ]

  return (
    <header className="sticky top-0 z-50 bg-linen/90 backdrop-blur-sm border-b border-midnight/10">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-serif text-lg md:text-xl text-midnight tracking-wide">
          {BRAND_NAME}
        </span>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-midnight/80">
          <a href="#services" className="hover:text-midnight transition-colors">
            {t('nav.services')}
          </a>
          <a href="#app" className="hover:text-midnight transition-colors">
            {t('nav.app')}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher className="hidden sm:flex" />

          <button
            type="button"
            onClick={onGuestAccess}
            className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-midnight/50 hover:text-midnight/80 transition-colors"
          >
            <KeyRound size={14} />
            {t('nav.guestAccess')}
          </button>

          <button
            type="button"
            onClick={onOwnerAccess}
            className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-midnight/50 hover:text-midnight/80 transition-colors"
          >
            <UserCog size={14} />
            {t('nav.ownerAccess')}
          </button>

          <InstallAppButton />

          <a
            href="#simulateur"
            className="hidden sm:inline-block bg-gold hover:bg-gold/90 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors shadow-sm"
          >
            {t('nav.ctaEstimate')}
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
            <div className="flex justify-center pb-4 mb-1 border-b border-midnight/5">
              <LanguageSwitcher />
            </div>
            {mobileLinks.map((link) => (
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
              {t('nav.ctaEstimate')}
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
