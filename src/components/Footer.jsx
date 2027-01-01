import { Facebook, Instagram, Linkedin } from 'lucide-react'
import {
  BRAND_NAME,
  SEO_SECTORS,
  SEO_FOOTER_TEXT,
  NEIGHBORHOOD_PAGES,
  SOCIAL_LINKS,
} from '../constants'
import { useLanguage } from '../i18n/LanguageContext'

const NEIGHBORHOOD_SLUG_BY_NAME = NEIGHBORHOOD_PAGES.reduce(
  (acc, page) => ({ ...acc, [page.name]: page.slug }),
  {},
)

export default function Footer({ onAdminAccess, onNeighborhoodAccess }) {
  const { t } = useLanguage()

  return (
    <footer className="bg-midnight text-white/70 py-14">
      <div className="max-w-5xl mx-auto px-6">
        <p className="uppercase tracking-[0.2em] text-xs text-gold font-semibold mb-4">
          Nos Secteurs d'Intervention — Littoral Agathois
        </p>

        <div className="flex flex-wrap gap-2 mb-5">
          {SEO_SECTORS.map((sector) => {
            const slug = NEIGHBORHOOD_SLUG_BY_NAME[sector]

            if (!slug) {
              return (
                <span
                  key={sector}
                  className="text-xs text-white/70 border border-white/15 rounded-full px-3 py-1.5"
                >
                  {sector}
                </span>
              )
            }

            return (
              <a
                key={sector}
                href={`?quartier=${slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  onNeighborhoodAccess(slug)
                }}
                className="text-xs text-white/70 border border-white/15 rounded-full px-3 py-1.5 hover:border-gold hover:text-gold transition-colors"
              >
                {sector}
              </a>
            )
          })}
        </div>

        <p className="text-sm leading-relaxed max-w-2xl mb-8">{SEO_FOOTER_TEXT}</p>

        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center flex-wrap gap-4">
            <p className="text-xs text-white/40">
              © {new Date().getFullYear()} {BRAND_NAME} — {t('marketing.footer.copyrightSuffix')}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="text-white/40 hover:text-gold transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="text-white/40 hover:text-gold transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-white/40 hover:text-gold transition-colors"
              >
                <Linkedin size={16} />
              </a>
            </div>
          </div>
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
