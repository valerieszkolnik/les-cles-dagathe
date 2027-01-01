import { Check, ShieldCheck } from 'lucide-react'
import { CONCIERGE_TIERS, PRESTIGE_COMMITMENTS } from '../constants'
import { useLanguage } from '../i18n/LanguageContext'

export default function ConciergeTiers() {
  const { t } = useLanguage()

  return (
    <section id="niveaux" className="py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            {t('marketing.tiers.kicker')}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            {t('marketing.tiers.title')}
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {CONCIERGE_TIERS.map((tier) => {
            const copy = t(`marketing.tiers.items.${tier.id}`)
            return (
              <div
                key={tier.id}
                className={`rounded-2xl p-7 flex flex-col h-full ${
                  tier.highlighted
                    ? 'bg-midnight text-white border-2 border-gold shadow-xl md:-translate-y-2'
                    : 'bg-white border border-midnight/5 shadow-sm text-midnight'
                }`}
              >
                {tier.highlighted && (
                  <span className="self-start bg-gold text-white text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full mb-4">
                    {t('marketing.tiers.highlightedBadge')}
                  </span>
                )}

                <h3 className="font-serif text-xl mb-1.5">{copy.name}</h3>
                <p
                  className={`text-sm mb-6 ${
                    tier.highlighted ? 'text-white/60' : 'text-midnight/60'
                  }`}
                >
                  {copy.tagline}
                </p>

                <ul className="space-y-3 flex-1">
                  {copy.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-sm">
                      <Check
                        size={16}
                        className={`shrink-0 mt-0.5 ${
                          tier.highlighted ? 'text-gold' : 'text-olive'
                        }`}
                      />
                      <span className={tier.highlighted ? 'text-white/85' : 'text-midnight/75'}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#simulateur"
                  className={`mt-7 block text-center text-sm font-semibold py-2.5 rounded-full transition-colors ${
                    tier.highlighted
                      ? 'bg-gold hover:bg-gold/90 text-white'
                      : 'bg-midnight hover:bg-midnight/90 text-linen'
                  }`}
                >
                  {t('marketing.tiers.cta')}
                </a>
              </div>
            )
          })}
        </div>

        <div className="mt-10 bg-white border border-gold/30 rounded-2xl p-6 flex items-start gap-3 max-w-3xl mx-auto">
          <ShieldCheck size={20} className="text-gold shrink-0 mt-0.5" />
          <p className="text-sm text-midnight/70 leading-relaxed">
            {t('marketing.tiers.payoutNote')}
          </p>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {PRESTIGE_COMMITMENTS.map((commitment) => (
            <span
              key={commitment.id}
              className="text-xs text-midnight/70 bg-linen border border-midnight/10 rounded-full px-4 py-2"
            >
              {t(`marketing.tiers.prestige.${commitment.id}`)}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
