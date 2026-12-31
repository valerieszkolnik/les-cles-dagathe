import { useCallback, useEffect, useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { BRAND_NAME, OWNER_PROPERTY, OWNER_FINANCIALS } from '../../constants'
import { supabase } from '../../lib/supabase'
import CleaningReportCard from './CleaningReportCard'
import BookingsCalendar from './BookingsCalendar'

const currency = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const VILLA_SLUG = 'villa-saint-martin'

export default function OwnerSpace({ onBack }) {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchBookings = useCallback(async () => {
    const { data, error } = await supabase
      .from('bookings_calendar')
      .select('*')
      .eq('villa_slug', VILLA_SLUG)
      .order('start_date', { ascending: true })

    if (!error && data) {
      setBookings(data)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  const netRevenue = useMemo(
    () =>
      bookings
        .filter((b) => b.type === 'voyageur')
        .reduce((sum, b) => sum + Number(b.net_amount || 0), 0),
    [bookings],
  )

  const stats = [
    {
      id: 'net-revenue',
      label: 'Revenus nets versés',
      value: currency.format(netRevenue),
    },
    {
      id: 'occupancy',
      label: "Taux d'occupation",
      value: `${Math.round(OWNER_FINANCIALS.occupancyRate * 100)} %`,
    },
    {
      id: 'rating',
      label: 'Note voyageurs',
      value: `${OWNER_FINANCIALS.guestRating.toFixed(2).replace('.', ',')} / 5`,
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
            Retour à la vitrine
          </button>

          <p className="uppercase tracking-[0.25em] text-xs text-gold font-semibold mb-3">
            {BRAND_NAME} · Espace Propriétaire
          </p>
          <h1 className="font-serif text-2xl md:text-3xl mb-8">
            {OWNER_PROPERTY.name} — {OWNER_PROPERTY.location}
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
        <CleaningReportCard />
        <BookingsCalendar
          bookings={bookings}
          loading={loading}
          villaSlug={VILLA_SLUG}
          onChange={fetchBookings}
        />
      </div>
    </div>
  )
}
