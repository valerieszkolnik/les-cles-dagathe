import { useState } from 'react'
import { CalendarPlus, Lock, Trash2, Loader2 } from 'lucide-react'
import { supabase } from '../../lib/supabase'
import { useLanguage } from '../../i18n/LanguageContext'

function rangesOverlap(aStart, aEnd, bStart, bEnd) {
  return aStart < bEnd && bStart < aEnd
}

// Cherche le prochain créneau de `durationDays` jours entièrement libre,
// en évitant tout chevauchement avec les séjours voyageurs et les blocages existants.
function findNextFreeSlot(bookings, durationDays = 7) {
  let candidateStart = new Date()
  candidateStart.setHours(0, 0, 0, 0)
  candidateStart.setDate(candidateStart.getDate() + 1)

  for (let i = 0; i < 200; i++) {
    const candidateEnd = new Date(candidateStart)
    candidateEnd.setDate(candidateEnd.getDate() + durationDays)

    const conflict = bookings.find((b) =>
      rangesOverlap(
        candidateStart,
        candidateEnd,
        new Date(b.start_date),
        new Date(b.end_date),
      ),
    )

    if (!conflict) {
      return { start: candidateStart, end: candidateEnd }
    }
    candidateStart = new Date(conflict.end_date)
  }
  return null
}

function toISODate(date) {
  return date.toISOString().slice(0, 10)
}

export default function BookingsCalendar({ bookings, loading, villaSlug, onChange }) {
  const { t, localeTag } = useLanguage()
  const [blocking, setBlocking] = useState(false)
  const [removingId, setRemovingId] = useState(null)

  const dateFormatter = new Intl.DateTimeFormat(localeTag, {
    day: 'numeric',
    month: 'short',
  })

  function formatRange(startDate, endDate) {
    return `${dateFormatter.format(new Date(startDate))} → ${dateFormatter.format(
      new Date(endDate),
    )}`
  }

  const handleBlockPeriod = async () => {
    const slot = findNextFreeSlot(bookings)
    if (!slot) return

    setBlocking(true)

    // Dernière vérification anti-chevauchement juste avant l'écriture,
    // au cas où un séjour aurait été ajouté entre-temps.
    const hasConflict = bookings.some((b) =>
      rangesOverlap(slot.start, slot.end, new Date(b.start_date), new Date(b.end_date)),
    )

    if (!hasConflict) {
      await supabase.from('bookings_calendar').insert({
        villa_slug: villaSlug,
        start_date: toISODate(slot.start),
        end_date: toISODate(slot.end),
        type: 'proprietaire',
        guest_label: t('owner.calendar.personalStay'),
        net_amount: 0,
      })
      await onChange()
    }

    setBlocking(false)
  }

  const handleRemove = async (id) => {
    setRemovingId(id)
    await supabase.from('bookings_calendar').delete().eq('id', id).eq('type', 'proprietaire')
    await onChange()
    setRemovingId(null)
  }

  return (
    <div className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6 md:p-8">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h2 className="font-serif text-xl text-midnight">{t('owner.calendar.title')}</h2>
        <button
          type="button"
          onClick={handleBlockPeriod}
          disabled={blocking || loading}
          className="flex items-center gap-2 bg-midnight hover:bg-midnight/90 disabled:opacity-70 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-colors"
        >
          {blocking ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <CalendarPlus size={16} />
          )}
          {t('owner.calendar.blockButton')}
        </button>
      </div>

      {loading ? (
        <p className="text-sm text-midnight/50">{t('owner.calendar.loadingCalendar')}</p>
      ) : bookings.length === 0 ? (
        <p className="text-sm text-midnight/50">{t('owner.calendar.noBookings')}</p>
      ) : (
        <div className="space-y-3">
          {bookings.map((booking) => {
            const isBlocked = booking.type === 'proprietaire'
            return (
              <div
                key={booking.id}
                className="flex items-center justify-between gap-4 rounded-xl border border-midnight/5 bg-linen/50 px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  {isBlocked ? (
                    <Lock size={16} className="text-midnight/40 shrink-0" />
                  ) : null}
                  <div>
                    <p className="text-sm font-semibold text-midnight">
                      {booking.guest_label}
                    </p>
                    <p className="text-xs text-midnight/50">
                      {formatRange(booking.start_date, booking.end_date)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
                      isBlocked
                        ? 'bg-midnight/10 text-midnight/60'
                        : 'bg-olive/10 text-olive'
                    }`}
                  >
                    {isBlocked ? t('owner.calendar.blocked') : t('owner.calendar.confirmed')}
                  </span>
                  {isBlocked && (
                    <button
                      type="button"
                      onClick={() => handleRemove(booking.id)}
                      disabled={removingId === booking.id}
                      className="text-midnight/30 hover:text-red-500 transition-colors disabled:opacity-50"
                      aria-label={t('owner.calendar.unblockAria')}
                    >
                      {removingId === booking.id ? (
                        <Loader2 size={15} className="animate-spin" />
                      ) : (
                        <Trash2 size={15} />
                      )}
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
