import { useEffect } from 'react'
import { ChevronRight, TrendingUp, Percent, ShieldCheck } from 'lucide-react'
import RevenueSimulator from './RevenueSimulator'

const currency = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

function setMetaDescription(content) {
  let tag = document.querySelector('meta[name="description"]')
  if (!tag) {
    tag = document.createElement('meta')
    tag.setAttribute('name', 'description')
    document.head.appendChild(tag)
  }
  const previous = tag.getAttribute('content')
  tag.setAttribute('content', content)
  return previous
}

export default function NeighborhoodPage({ page, onBack }) {
  useEffect(() => {
    const previousTitle = document.title
    const seoDescription = `${page.subtitle} Tarif moyen constaté : ${currency.format(
      page.avgNightlyRate,
    )}/nuit, taux d'occupation moyen ${Math.round(page.avgOccupancyRate * 100)} %.`

    document.title = `${page.h1} | Les Clés d'Agathé`
    const previousDescription = setMetaDescription(seoDescription)

    return () => {
      document.title = previousTitle
      if (previousDescription !== null) {
        setMetaDescription(previousDescription)
      }
    }
  }, [page])

  const handleBack = (e) => {
    e.preventDefault()
    onBack()
  }

  return (
    <div className="min-h-screen bg-linen">
      <div className="bg-midnight text-white">
        <div className="max-w-5xl mx-auto px-6 pt-8 pb-14">
          <nav
            aria-label="Fil d'Ariane"
            className="flex items-center gap-2 text-xs text-white/50 mb-8"
          >
            <a href="/" onClick={handleBack} className="hover:text-white transition-colors">
              Accueil
            </a>
            <ChevronRight size={12} />
            <span>Cap d'Agde</span>
            <ChevronRight size={12} />
            <span className="text-gold font-semibold">{page.name}</span>
          </nav>

          <p className="uppercase tracking-[0.25em] text-xs text-gold font-semibold mb-4">
            Cap d'Agde · {page.name}
          </p>
          <h1 className="font-serif text-3xl md:text-4xl leading-tight max-w-2xl mb-4">
            {page.h1}
          </h1>
          <p className="text-white/70 text-base max-w-2xl mb-10">{page.subtitle}</p>

          <div className="grid grid-cols-2 gap-4 max-w-md">
            <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4">
              <div className="flex items-center gap-1.5 text-gold mb-1.5">
                <TrendingUp size={15} />
                <span className="text-[11px] uppercase tracking-wide font-semibold">
                  Tarif moyen constaté
                </span>
              </div>
              <p className="font-serif text-2xl">
                {currency.format(page.avgNightlyRate)}
                <span className="text-sm text-white/50 font-sans"> /nuit</span>
              </p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-2xl px-5 py-4">
              <div className="flex items-center gap-1.5 text-gold mb-1.5">
                <Percent size={15} />
                <span className="text-[11px] uppercase tracking-wide font-semibold">
                  Occupation moyenne
                </span>
              </div>
              <p className="font-serif text-2xl">
                {Math.round(page.avgOccupancyRate * 100)} %
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-14">
        <div className="grid md:grid-cols-3 gap-10 mb-16">
          <div className="md:col-span-2">
            <h2 className="font-serif text-2xl text-midnight mb-4">
              Gérer un bien à {page.name}
            </h2>
            <p className="text-sm text-midnight/70 leading-relaxed">{page.intro}</p>
          </div>

          <div>
            <h2 className="font-serif text-lg text-midnight mb-4">
              Notre intendance sur ce secteur
            </h2>
            <ul className="space-y-3">
              {page.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5 text-sm">
                  <ShieldCheck size={16} className="text-gold shrink-0 mt-0.5" />
                  <span className="text-midnight/75">{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <RevenueSimulator initialNeighborhoodId={page.neighborhoodId} />
      </div>
    </div>
  )
}
