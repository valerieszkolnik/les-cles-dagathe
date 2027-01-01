import {
  CarFront,
  ChefHat,
  Sailboat,
  ShoppingBasket,
  Baby,
  Flower2,
} from 'lucide-react'
import { BEST_SELLER_SERVICES } from '../constants'
import { useLanguage } from '../i18n/LanguageContext'

const ICONS = {
  'transferts-prives': CarFront,
  'chef-prive-domicile': ChefHat,
  'location-bateau-port': Sailboat,
  'courses-rangees': ShoppingBasket,
  'baby-sitter': Baby,
  'massage-spa': Flower2,
}

export default function BestSellers() {
  const { t } = useLanguage()

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            {t('marketing.bestSellers.kicker')}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            {t('marketing.bestSellers.title')}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-12">
          {BEST_SELLER_SERVICES.map((service) => {
            const Icon = ICONS[service.id]
            const copy = t(`marketing.bestSellers.items.${service.id}`)
            return (
              <div key={service.id} className="flex items-start gap-4">
                <Icon size={28} strokeWidth={1.25} className="text-gold shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-serif text-base text-midnight mb-1">
                    {copy.title}
                  </h3>
                  <p className="text-sm text-midnight/60 leading-relaxed">
                    {copy.description}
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
