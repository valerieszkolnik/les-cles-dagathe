import { useState } from 'react'
import { BedDouble, Users, Waves, Mountain, X } from 'lucide-react'
import { SIGNATURE_PROPERTIES } from '../constants'

const currency = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

function PropertyCard({ property, onOpen }) {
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
          {property.location}
        </span>
      </div>

      <div className="p-6">
        <h3 className="font-serif text-xl text-midnight mb-1">
          {property.name}
        </h3>
        <p className="text-sm text-midnight/60 mb-4">{property.tagline}</p>

        <div className="flex items-center gap-4 text-xs text-midnight/60 mb-5">
          <span className="flex items-center gap-1.5">
            <BedDouble size={14} className="text-gold" />
            {property.bedrooms} ch.
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={14} className="text-gold" />
            {property.capacity} pers.
          </span>
          {property.hasPool && (
            <span className="flex items-center gap-1.5">
              <Waves size={14} className="text-gold" />
              Piscine
            </span>
          )}
          {property.brescouView && (
            <span className="flex items-center gap-1.5">
              <Mountain size={14} className="text-gold" />
              Vue Brescou
            </span>
          )}
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-midnight">
            Dès {currency.format(property.priceFromWeek)}
            <span className="text-midnight/50 font-normal"> / semaine</span>
          </span>
          <span className="text-xs font-semibold text-gold group-hover:underline">
            Voir la fiche
          </span>
        </div>
      </div>
    </button>
  )
}

function PropertyModal({ property, onClose }) {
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
            {property.location}
          </span>
        </div>

        <div className="p-6 md:p-8">
          <h3 className="font-serif text-2xl text-midnight mb-1">
            {property.name}
          </h3>
          <p className="text-sm text-midnight/60 mb-5">{property.tagline}</p>

          <div className="flex flex-wrap items-center gap-4 text-xs text-midnight/60 mb-6">
            <span className="flex items-center gap-1.5">
              <BedDouble size={14} className="text-gold" />
              {property.bedrooms} chambres
            </span>
            <span className="flex items-center gap-1.5">
              <Users size={14} className="text-gold" />
              Jusqu'à {property.capacity} personnes
            </span>
            {property.hasPool && (
              <span className="flex items-center gap-1.5">
                <Waves size={14} className="text-gold" />
                Piscine privée
              </span>
            )}
            {property.brescouView && (
              <span className="flex items-center gap-1.5">
                <Mountain size={14} className="text-gold" />
                Vue sur le fort de Brescou
              </span>
            )}
          </div>

          <p className="text-sm text-midnight/70 leading-relaxed mb-6">
            {property.description}
          </p>

          <div className="bg-linen/60 rounded-xl p-5 mb-6">
            <p className="text-xs uppercase tracking-wide text-midnight/50 font-semibold mb-3">
              Équipements & prestations
            </p>
            <ul className="space-y-2">
              {property.amenities.map((amenity) => (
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
              Dès {currency.format(property.priceFromWeek)}
              <span className="text-midnight/50 text-sm font-sans"> / semaine</span>
            </span>
            <a
              href="#simulateur"
              onClick={onClose}
              className="bg-gold hover:bg-gold/90 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
            >
              Demander une disponibilité
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function PropertyCollection() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="collection" className="py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            Notre Collection
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            Cap d'Agde
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SIGNATURE_PROPERTIES.map((property) => (
            <PropertyCard
              key={property.id}
              property={property}
              onOpen={setSelected}
            />
          ))}
        </div>
      </div>

      {selected && (
        <PropertyModal property={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  )
}
