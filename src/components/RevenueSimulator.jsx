import { useMemo, useState } from 'react'
import emailjs from '@emailjs/browser'
import { Check, Loader2 } from 'lucide-react'
import {
  NEIGHBORHOODS,
  PROPERTY_TYPES,
  SEASON_PERIODS,
  PRICE_PER_EXTRA_GUEST,
  BASE_CAPACITY,
  MIN_CAPACITY,
  MAX_CAPACITY,
  COMMISSION_RATE,
  OCCUPANCY_LOW,
  OCCUPANCY_HIGH,
  EMAILJS_CONFIG,
} from '../constants'
import { supabase } from '../lib/supabase'
import { useLanguage } from '../i18n/LanguageContext'

const fieldClass =
  'w-full rounded-lg border border-[#E5DEC9] bg-white px-4 py-3 text-sm text-midnight placeholder:text-midnight/35 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors'

const labelClass =
  'block text-[11px] font-semibold uppercase tracking-[0.18em] text-midnight/60 mb-2'

export default function RevenueSimulator({ initialNeighborhoodId }) {
  const { t, localeTag } = useLanguage()
  const currency = useMemo(
    () =>
      new Intl.NumberFormat(localeTag, {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
      }),
    [localeTag],
  )

  const [neighborhoodId, setNeighborhoodId] = useState(
    initialNeighborhoodId || NEIGHBORHOODS[0].id,
  )
  const [propertyTypeId, setPropertyTypeId] = useState(PROPERTY_TYPES[0].id)
  const [capacity, setCapacity] = useState(4)
  const [periodId, setPeriodId] = useState(SEASON_PERIODS[1].id)

  const [form, setForm] = useState({ name: '', phone: '', email: '' })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)

  const neighborhood = NEIGHBORHOODS.find((n) => n.id === neighborhoodId)
  const propertyType = PROPERTY_TYPES.find((p) => p.id === propertyTypeId)
  const period = SEASON_PERIODS.find((s) => s.id === periodId)

  const neighborhoodLabel = t(`simulator.neighborhoods.${neighborhood.id}`)
  const propertyTypeLabel = t(`simulator.propertyTypes.${propertyType.id}`)
  const periodLabel = t(`simulator.seasons.${period.id}`)

  const { netLow, netHigh, nightlyPrice } = useMemo(() => {
    const extraGuests = Math.max(0, capacity - BASE_CAPACITY)
    const nightly =
      propertyType.basePrice * neighborhood.multiplier +
      extraGuests * PRICE_PER_EXTRA_GUEST

    const grossLow = nightly * period.nights * OCCUPANCY_LOW
    const grossHigh = nightly * period.nights * OCCUPANCY_HIGH

    return {
      nightlyPrice: nightly,
      netLow: Math.round((grossLow * (1 - COMMISSION_RATE)) / 50) * 50,
      netHigh: Math.round((grossHigh * (1 - COMMISSION_RATE)) / 50) * 50,
    }
  }, [neighborhood, propertyType, capacity, period])

  const revenueRange = `${currency.format(netLow)} – ${currency.format(netHigh)}`

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || submitting) return

    setSubmitting(true)
    setError(false)

    const templateParams = {
      subject: "Nouvelle estimation Cap d'Agde — Les Clés d'Agathé",
      type_demande: 'Estimation propriétaire',
      nom: form.name,
      contact: form.phone,
      email: form.email,
      to_email: form.email,
      quartier: neighborhoodLabel,
      type_bien: propertyTypeLabel,
      capacite: capacity,
      periode: periodLabel,
      revenus_nets_estimes: revenueRange,
      villa: '',
      extra: '',
      prix: '',
    }

    // Sauvegarde silencieuse en base, en parallèle de l'envoi email :
    // une erreur Supabase ne doit jamais bloquer la confirmation propriétaire.
    const savePromise = supabase
      .from('owner_leads')
      .insert({
        name: form.name,
        phone: form.phone,
        email: form.email,
        quartier: neighborhoodLabel,
        type_bien: propertyTypeLabel,
        capacite: capacity,
        periode: periodLabel,
        revenus_nets_estimes: revenueRange,
      })
      .then(() => {})
      .catch(() => {})

    const emailPromise = Promise.all([
      emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.adminTemplateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey },
      ),
      emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.clientTemplateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey },
      ),
    ])

    try {
      await Promise.all([savePromise, emailPromise])
      setSubmitted(true)
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section id="simulateur" className="bg-linen py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            {t('simulator.kicker')}
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            {t('simulator.title')}
          </h2>
        </div>

        <div className="bg-white rounded-3xl shadow-xl shadow-midnight/5 border border-midnight/5 p-6 md:p-10 grid md:grid-cols-2 gap-10 items-stretch">
          <div className="flex flex-col justify-between space-y-6">
            <div>
              <label className={labelClass}>{t('simulator.neighborhoodLabel')}</label>
              <select
                value={neighborhoodId}
                onChange={(e) => setNeighborhoodId(e.target.value)}
                className={fieldClass}
              >
                {NEIGHBORHOODS.map((n) => (
                  <option key={n.id} value={n.id}>
                    {t(`simulator.neighborhoods.${n.id}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>{t('simulator.propertyTypeLabel')}</label>
              <select
                value={propertyTypeId}
                onChange={(e) => setPropertyTypeId(e.target.value)}
                className={fieldClass}
              >
                {PROPERTY_TYPES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {t(`simulator.propertyTypes.${p.id}`)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>
                {t('simulator.capacityLabel')} : <span className="text-gold">{capacity}</span>
              </label>
              <input
                type="range"
                min={MIN_CAPACITY}
                max={MAX_CAPACITY}
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                className="w-full accent-gold"
              />
              <div className="flex justify-between text-xs text-midnight/50 mt-1">
                <span>{MIN_CAPACITY}</span>
                <span>{MAX_CAPACITY}</span>
              </div>
            </div>

            <div>
              <label className={labelClass}>{t('simulator.periodLabel')}</label>
              <select
                value={periodId}
                onChange={(e) => setPeriodId(e.target.value)}
                className={fieldClass}
              >
                {SEASON_PERIODS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {t(`simulator.seasons.${s.id}`)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <div className="bg-midnight rounded-2xl p-6 md:p-8 text-center flex-1 flex flex-col justify-center">
              <p className="text-white/60 text-sm mb-2">{t('simulator.resultLabel')}</p>
              <p className="font-serif text-3xl md:text-4xl text-white">
                {revenueRange}
              </p>
              <p className="text-white/50 text-xs mt-3">
                {t('simulator.soit')}
                {Math.round(nightlyPrice)} € {t('simulator.perNight')}
              </p>
              <p className="text-white/50 text-[11px] mt-3 leading-relaxed">
                {t('simulator.commissionNotePrefix')}{' '}
                {Math.round(COMMISSION_RATE * 100)}{' '}
                {t('simulator.commissionNoteSuffix')}
              </p>
            </div>

            <div className="mt-6">
              {submitted ? (
                <div className="relative bg-linen border border-gold rounded-2xl px-6 py-7 text-center overflow-hidden">
                  <span className="inline-flex items-center gap-1.5 bg-olive/10 text-olive text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
                    <Check size={13} />
                    {t('simulator.confirmedBadge')}
                  </span>
                  <h3 className="font-serif text-xl text-midnight mb-2">
                    {t('simulator.confirmedThanks')} {form.name}
                  </h3>
                  <p className="text-sm text-midnight/65 leading-relaxed mb-5">
                    {t('simulator.confirmedBody')}
                  </p>
                  <div className="text-left bg-white/70 rounded-xl border border-gold/30 divide-y divide-gold/15">
                    <div className="flex items-center justify-between px-4 py-2.5 text-xs">
                      <span className="text-midnight/50 uppercase tracking-wide">
                        {t('simulator.recapNeighborhood')}
                      </span>
                      <span className="font-semibold text-midnight">
                        {neighborhoodLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5 text-xs">
                      <span className="text-midnight/50 uppercase tracking-wide">
                        {t('simulator.recapPropertyType')}
                      </span>
                      <span className="font-semibold text-midnight">
                        {propertyTypeLabel}
                      </span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-2.5 text-xs">
                      <span className="text-midnight/50 uppercase tracking-wide">
                        {t('simulator.recapRevenue')}
                      </span>
                      <span className="font-semibold text-gold">
                        {revenueRange}
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    placeholder={t('simulator.namePlaceholder')}
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    className={fieldClass}
                  />
                  <input
                    type="tel"
                    placeholder={t('simulator.phonePlaceholder')}
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    className={fieldClass}
                  />
                  <input
                    type="email"
                    required
                    placeholder={t('simulator.emailPlaceholder')}
                    value={form.email}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, email: e.target.value }))
                    }
                    className={fieldClass}
                  />
                  {error && (
                    <p className="text-xs text-red-600">{t('simulator.formError')}</p>
                  )}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2 bg-midnight hover:bg-midnight/90 disabled:opacity-70 text-linen font-semibold py-3 rounded-lg transition-colors"
                  >
                    {submitting && <Loader2 size={16} className="animate-spin" />}
                    {submitting ? t('simulator.submitting') : t('simulator.submit')}
                  </button>
                  <p className="text-center text-xs font-medium text-olive">
                    {t('simulator.reassurance')}
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
