import { Camera, Anchor, Waves } from 'lucide-react'

const ITEMS = [
  {
    icon: Camera,
    title: 'Rapport photo horodaté',
    description:
      'Après chaque ménage, recevez un reportage photo daté confirmant la propreté irréprochable de votre bien.',
  },
  {
    icon: Anchor,
    title: 'Conciergerie VIP voyageurs',
    description:
      'Location de bateau, chef à domicile, courses livrées : une expérience sur-mesure pour vos locataires.',
  },
  {
    icon: Waves,
    title: 'Entretien piscine & villa',
    description:
      'Suivi technique et entretien de la piscine et du jardin toute l\'année, même hors saison.',
  },
]

export default function TrustSection() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            Sérénité & Technologie
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            Une tranquillité d'esprit totale
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {ITEMS.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="bg-white rounded-2xl border border-midnight/5 shadow-sm shadow-midnight/5 p-8 text-center hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-gold/10 flex items-center justify-center">
                <Icon className="text-gold" size={22} />
              </div>
              <h3 className="font-serif text-lg text-midnight mb-2">{title}</h3>
              <p className="text-sm text-midnight/65 leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
