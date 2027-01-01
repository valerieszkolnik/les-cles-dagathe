import { BRAND_NAME, SEO_SECTORS, SEO_FOOTER_TEXT } from '../constants'

export default function Footer({ onAdminAccess }) {
  return (
    <footer className="bg-midnight text-white/70 py-14">
      <div className="max-w-5xl mx-auto px-6">
        <p className="uppercase tracking-[0.2em] text-xs text-gold font-semibold mb-4">
          Nos Secteurs d'Intervention — Littoral Agathois
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {SEO_SECTORS.map((sector) => (
            <span
              key={sector}
              className="text-xs text-white/70 border border-white/15 rounded-full px-3 py-1.5"
            >
              {sector}
            </span>
          ))}
        </div>

        <p className="text-sm leading-relaxed max-w-2xl mb-8">{SEO_FOOTER_TEXT}</p>

        <div className="flex items-center justify-between flex-wrap gap-3">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} {BRAND_NAME} — Conciergerie privée, Cap d'Agde
          </p>
          <button
            type="button"
            onClick={onAdminAccess}
            className="text-xs text-white/25 hover:text-white/50 transition-colors"
          >
            Accès Intendance
          </button>
        </div>
      </div>
    </footer>
  )
}
