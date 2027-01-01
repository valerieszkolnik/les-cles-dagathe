import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowLeft, KeyRound, Loader2 } from 'lucide-react'
import { BRAND_NAME, OWNER_FINANCIALS, DEMO_OWNER_CODE } from '../../constants'
import { supabase } from '../../lib/supabase'
import { useLanguage } from '../../i18n/LanguageContext'
import CleaningReportCard from './CleaningReportCard'
import BookingsCalendar from './BookingsCalendar'

function OwnerCodeGate({ onUnlock, onBack }) {
  const { t } = useLanguage()
  const [code, setCode] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!code || submitting) return

    setSubmitting(true)
    setError(false)

    const { data } = await supabase
      .from('properties')
      .select('*')
      .eq('owner_code', code.trim().toUpperCase())
      .maybeSingle()

    if (data) {
      onUnlock(data)
    } else {
      setError(true)
    }
    setSubmitting(false)
  }

  return (
    <div className="min-h-screen bg-midnight flex flex-col items-center justify-center px-6">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-6 self-start max-w-sm w-full mx-auto"
      >
        <ArrowLeft size={16} />
        {t('owner.back')}
      </button>

      <div className="max-w-sm w-full bg-white rounded-2xl border border-gold/30 p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5">
          <KeyRound size={20} className="text-gold" />
        </div>
        <p className="uppercase tracking-[0.2em] text-xs text-gold font-semibold mb-2">
          {BRAND_NAME}
        </p>
        <h1 className="font-serif text-xl text-midnight mb-6">{t('owner.spaceTitle')}</h1>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            autoFocus
            placeholder={t('owner.codePlaceholder')}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full rounded-lg border border-[#E5DEC9] bg-white px-4 py-3 text-center text-sm font-semibold tracking-wide text-midnight placeholder:text-midnight/35 placeholder:font-normal placeholder:tracking-normal focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
          />
          {error && (
            <p className="text-xs text-red-600">{t('owner.unknownCode')}</p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 bg-midnight hover:bg-midnight/90 disabled:opacity-70 text-linen font-semibold py-3 rounded-lg transition-colors"
          >
            {submitting && <Loader2 size={16} className="animate-spin" />}
            {submitting ? t('owner.verifying') : t('owner.accessButton')}
          </button>
        </form>

        <p className="text-xs text-midnight/40 mt-6">
          {t('owner.demoCodeLabel')} {DEMO_OWNER_CODE}
        </p>
      </div>
    </div>
  )
}

export default function OwnerSpace({ onBack }) {
  const { t, localeTag } = useLanguage()
  const [property, setProperty] = useState(null)
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  const currency = useMemo(
    () =>
      new Intl.NumberFormat(localeTag, {
        style: 'currency',
        currency: 'EUR',
        maximumFractionDigits: 0,
      }),
    [localeTag],
  )

  const ratingFormatter = useMemo(
    () =>
      new Intl.NumberFormat(localeTag, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }),
    [localeTag],
  )

  const fetchBookings = useCallback(async (villaSlug) => {
    const { data, error } = await supabase
      .from('bookings_calendar')
      .select('*')
      .eq('villa_slug', villaSlug)
      .order('start_date', { ascending: true })

    if (!error && data) {
      setBookings(data)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    if (property) {
      setLoading(true)
      fetchBookings(property.villa_slug)
    }
  }, [property, fetchBookings])

  const netRevenue = useMemo(
    () =>
      bookings
        .filter((b) => b.type === 'voyageur')
        .reduce((sum, b) => sum + Number(b.net_amount || 0), 0),
    [bookings],
  )

  if (!property) {
    return <OwnerCodeGate onUnlock={setProperty} onBack={onBack} />
  }

  const stats = [
    {
      id: 'net-revenue',
      label: t('owner.statsNetRevenue'),
      value: currency.format(netRevenue),
    },
    {
      id: 'occupancy',
      label: t('owner.statsOccupancy'),
      value: `${Math.round(OWNER_FINANCIALS.occupancyRate * 100)} %`,
    },
    {
      id: 'rating',
      label: t('owner.statsRating'),
      value: `${ratingFormatter.format(OWNER_FINANCIALS.guestRating)} / 5`,
    },
  ]

  return (
    <div className="min-h-screen bg-linen">
      <div className="bg-midnight text-white">
        <div className="max-w-5xl mx-auto px-6 pt-6 pb-10">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            {t('owner.back')}
          </button>

          <p className="uppercase tracking-[0.25em] text-xs text-gold font-semibold mb-3">
            {BRAND_NAME} · {t('owner.spaceTitle')}
          </p>
          <h1 className="font-serif text-2xl md:text-3xl mb-8">
            {property.villa_name} — {property.location}
          </h1>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="bg-white/5 border border-white/10 rounded-2xl px-4 py-5 text-center"
              >
                <p className="font-serif text-xl md:text-2xl text-gold">
                  {stat.value}
                </p>
                <p className="text-white/50 text-xs mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-10 space-y-6">
        <CleaningReportCard villaSlug={property.villa_slug} />
        <BookingsCalendar
          bookings={bookings}
          loading={loading}
          villaSlug={property.villa_slug}
          onChange={() => fetchBookings(property.villa_slug)}
        />
      </div>
    </div>
  )
}
