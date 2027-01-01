import { Sailboat, ChefHat, Wine } from 'lucide-react'
import { LIFESTYLE_EXPERIENCES } from '../constants'

const ICONS = {
  'sortie-brescou': Sailboat,
  'chef-prive-villa': ChefHat,
  'accueil-caves-herault': Wine,
}

const GRADIENTS = {
  'sortie-brescou':
    'linear-gradient(155deg, #EFEAE0 0%, #B7CFCB 40%, #4F7A74 100%)',
  'chef-prive-villa':
    'linear-gradient(155deg, #F4EFE6 0%, #E2CDA8 45%, #B9895A 100%)',
  'accueil-caves-herault':
    'linear-gradient(155deg, #F2EEE3 0%, #D9C9A3 40%, #6E5A3E 100%)',
}

export default function LifestyleConcierge() {
  return (
    <section id="services-vip" className="py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            L'Art de Vivre
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            Conciergerie & expériences réservées
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {LIFESTYLE_EXPERIENCES.map((experience) => {
            const Icon = ICONS[experience.id]
            return (
              <div
                key={experience.id}
                className="bg-white rounded-2xl border border-midnight/5 shadow-sm overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div
                  className="h-40 flex items-center justify-center"
                  style={{ background: GRADIENTS[experience.id] }}
                >
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
                    <Icon size={24} className="text-midnight" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-lg text-midnight mb-2">
                    {experience.title}
                  </h3>
                  <p className="text-sm text-midnight/65 leading-relaxed">
                    {experience.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
