import { useMemo, useState } from 'react'
import { BedDouble, Users, Waves, Mountain, X } from 'lucide-react'
import { SIGNATURE_PROPERTIES } from '../constants'
import { useLanguage } from '../i18n/LanguageContext'

function PropertyCard({ property, copy, currency, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(property)}
      className="group text-left bg-white rounded-2xl border border-midnight/5 shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
    >
      <div
        className="h-56 relative"
        style={{ background: property.gradient }}
      >
        <div className="absolute inset-0 bg-midnight/0 group-hover:bg-midnight/10 transition-colors" />
        <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-midnight text-xs font-semibold px-3 py-1.5 rounded-full">
          {copy.location}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-serif text-xl text-midnight mb-1">{copy.name}</h3>
        <p className="text-sm text-midnight/60 mb-4">{copy.tagline}</p>

        <div className="flex items-center gap-4 text-xs text-midnight/60 mb-5">
          <span className="flex items-center gap-1.5">
            <BedDouble size={14} className="text-gold" />
            {property.bedrooms} {copy.t('collections.bedroomsShort')}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={14} className="text-gold" />
            {property.capacity} {copy.t('collections.peopleShort')}
          </span>
          {property.hasPool && (
            <span className="flex items-center gap-1.5">
              <Waves size={14} className="text-gold" />
              {copy.t('collections.pool')}
            </span>
          )}
          {property.brescouView && (
            <span className="flex items-center gap-1.5">
              <Mountain size={14} className="text-gold" />
              {copy.t('collections.brescouView')}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-midnight">
            {copy.t('collections.from')} {currency.format(property.priceFromWeek)}
            <span className="text-midnight/50 font-normal">
              {' '}
              {copy.t('collections.perWeek')}
            </span>
          </span>
          <span className="text-xs font-semibold text-gold group-hover:underline">
            {copy.t('collections.viewDetails')}
          </span>
        </div>
      </div>
    </button>
  )
}

function PropertyModal({ property, copy, currency, onClose }) {
  return (
    <div
      className="fixed inset-0 h-dvh w-screen z-[100] bg-midnight/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl"
      >
        <div className="h-48 md:h-64 relative" style={{ background: property.gradient }}>
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center text-midnight/70 hover:text-midnight"
          >
            <X size={18} />
          </button>
          <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-midnight text-xs font-semibold px-3 py-1.5 rounded-full">
            {copy.location}
          </span>
        </div>

        <div className="p-6 md:p-8">
          <h3 className="font-serif text-2xl text-midnight mb-1">{copy.name}</h3>
          <p className="text-sm text-midnight/60 mb-5">{copy.tagline}</p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-midnight/60 mb-6">
            <span className="flex items-center gap-1.5">
              <BedDouble size={14} className="text-gold" />
              {property.bedrooms} {copy.t('collections.bedroomsLong')}
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={14} className="text-gold" />
              {copy.t('collections.upTo')} {property.capacity} {copy.t('collections.people')}
            </span>
            {property.hasPool && (
              <span className="flex items-center gap-1.5">
                <Waves size={14} className="text-gold" />
                {copy.t('collections.poolPrivate')}
              </span>
            )}
            {property.brescouView && (
              <span className="flex items-center gap-1.5">
                <Mountain size={14} className="text-gold" />
                {copy.t('collections.brescouViewLong')}
              </span>
            )}
          </div>

          <p className="text-sm text-midnight/70 leading-relaxed mb-6">
            {copy.description}
          </p>

          <div className="bg-linen/60 rounded-xl p-5 mb-6">
            <p className="text-xs uppercase tracking-wide text-midnight/50 font-semibold mb-3">
              {copy.t('collections.amenitiesLabel')}
            </p>
            <ul className="space-y-2">
              {copy.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="text-sm text-midnight/70 flex items-start gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                  {amenity}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between">
            <span className="font-serif text-xl text-midnight">
              {copy.t('collections.from')} {currency.format(property.priceFromWeek)}
              <span className="text-midnight/50 text-sm font-sans">
                {' '}
                {copy.t('collections.perWeek')}
              </span>
            </span>
            <a
              href="#simulateur"
              onClick={onClose}
              className="bg-gold hover:bg-gold/90 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              {copy.t('collections.requestAvailability')}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PropertyCollection() {
  const { t, localeTag } = useLanguage()
  const [selected, setSelected] = useState(null)

  const currency = useMemo(
    () =>
      new Intl.NumberFormat(localeTag, {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
      }),
    [localeTag],
  )

  const getCopy = (property) => {
    const entry = t(`collections.properties.${property.id}`)
    return { ...entry, t }
  }

  return (
    <section id="collection" className="py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            {t('collections.kicker')}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            {t('collections.title')}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SIGNATURE_PROPERTIES.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              copy={getCopy(property)}
              currency={currency}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>

      {selected && (
        <PropertyModal
          property={selected}
          copy={getCopy(selected)}
          currency={currency}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}
