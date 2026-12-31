import { MapPin } from 'lucide-react'
import { ADDRESS_BOOK } from '../../constants'

export default function AddressBookTab() {
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {ADDRESS_BOOK.map((place) => (
        <div
          key={place.id}
          className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6"
        >
          <div className="flex items-center gap-2 mb-2">
            <MapPin size={14} className="text-gold" />
            <span className="text-xs uppercase tracking-wide text-olive font-semibold">
              {place.category}
            </span>
          </div>
          <h3 className="font-serif text-lg text-midnight mb-1.5">{place.name}</h3>
          <p className="text-sm text-midnight/65 leading-relaxed">
            {place.description}
          </p>
        </div>
      ))}
    </div>
  )
}
