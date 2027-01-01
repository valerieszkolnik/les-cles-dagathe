import { Camera, Anchor, Waves } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const ITEMS = [
  { id: 'photo-report', icon: Camera },
  { id: 'vip-concierge', icon: Anchor },
  { id: 'pool-upkeep', icon: Waves },
]

export default function TrustSection() {
  const { t } = useLanguage()

  return (
    <section id="services" className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            {t('marketing.trust.kicker')}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            {t('marketing.trust.title')}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {ITEMS.map(({ id, icon: Icon }) => {
            const copy = t(`marketing.trust.items.${id}`)
            return (
              <div
                key={id}
                className="bg-white rounded-2xl border border-midnight/5 shadow-sm shadow-midnight/5 p-8 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 mx-auto mb-5 rounded-full bg-gold/10 flex items-center justify-center">
                  <Icon className="text-gold" size={22} />
                </div>
                <h3 className="font-serif text-lg text-midnight mb-2">{copy.title}</h3>
                <p className="text-sm text-midnight/65 leading-relaxed">
                  {copy.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
