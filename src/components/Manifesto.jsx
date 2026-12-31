import { Camera, Shirt, ShieldCheck, Wrench } from 'lucide-react'
import { MANIFESTO_QUOTE, HOTEL_COMMITMENTS } from '../constants'

const ICONS = {
  'shooting-redaction': Camera,
  'linge-5-etoiles': Shirt,
  'selection-voyageurs': ShieldCheck,
  'intendance-technique': Wrench,
}

export default function Manifesto() {
  return (
    <section className="bg-midnight text-white py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-gold font-semibold mb-6">
            L'Exigence Les Clés d'Agathé
          </p>
          <blockquote className="font-serif text-2xl md:text-3xl leading-snug max-w-2xl mx-auto">
            "{MANIFESTO_QUOTE.text}"
          </blockquote>
          <p className="text-white/50 text-sm mt-5">— {MANIFESTO_QUOTE.author}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {HOTEL_COMMITMENTS.map((commitment) => {
            const Icon = ICONS[commitment.id]
            return (
              <div
                key={commitment.id}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full flex flex-col"
              >
                <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center mb-4">
                  <Icon size={18} className="text-gold" />
                </div>
                <h3 className="font-serif text-base mb-2 min-h-[3.5rem]">
                  {commitment.title}
                </h3>
                <p className="text-sm text-white/60 leading-relaxed">
                  {commitment.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
