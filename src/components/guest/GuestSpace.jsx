import { useEffect, useState } from 'react'
import { ArrowLeft, MessageCircle, Phone } from 'lucide-react'
import {
  BRAND_NAME,
  GUEST_STAY,
  DEFAULT_STAY_ACCESS_CODE,
  CHECKIN_CODE_REVEAL_HOURS,
} from '../../constants'
import { supabase } from '../../lib/supabase'
import { useLanguage } from '../../i18n/LanguageContext'
import AccessTab from './AccessTab'
import ConciergeTab from './ConciergeTab'
import AddressBookTab from './AddressBookTab'

function getStayCodeFromUrl() {
  if (typeof window === 'undefined') return null
  return new URLSearchParams(window.location.search).get('sejour')
}

export default function GuestSpace({ onBack }) {
  const { t, localeTag } = useLanguage()
  const [activeTab, setActiveTab] = useState('access')
  const [stay, setStay] = useState(null)
  const [loading, setLoading] = useState(true)

  const accessCode = getStayCodeFromUrl() || DEFAULT_STAY_ACCESS_CODE

  const TABS = [
    { id: 'access', label: t('guest.tabs.access') },
    { id: 'concierge', label: t('guest.tabs.concierge') },
    { id: 'addresses', label: t('guest.tabs.addresses') },
  ]

  const dateFormatter = new Intl.DateTimeFormat(localeTag, {
    day: 'numeric',
    month: 'long',
  })

  function formatStayDates(checkIn, checkOut) {
    return `${dateFormatter.format(new Date(checkIn))} → ${dateFormatter.format(
      new Date(checkOut),
    )}`
  }

  useEffect(() => {
    let active = true

    supabase
      .from('stays')
      .select('*')
      .eq('access_code', accessCode)
      .maybeSingle()
      .then(({ data }) => {
        if (active) {
          setStay(data)
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [accessCode])

  const villaName = stay?.villa_name || GUEST_STAY.propertyName
  const checkIn = stay?.checkin || GUEST_STAY.checkIn
  const checkOut = stay?.checkout || GUEST_STAY.checkOut

  const hoursUntilCheckin = stay
    ? (new Date(stay.checkin).getTime() - Date.now()) / (1000 * 60 * 60)
    : null
  const codesRevealed =
    hoursUntilCheckin === null ? true : hoursUntilCheckin <= CHECKIN_CODE_REVEAL_HOURS
  const unlockAt = stay
    ? new Date(
        new Date(stay.checkin).getTime() - CHECKIN_CODE_REVEAL_HOURS * 60 * 60 * 1000,
      )
    : null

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
            {t('guest.back')}
          </button>

          <p className="uppercase tracking-[0.25em] text-xs text-gold font-semibold mb-3">
            {BRAND_NAME} · {t('guest.personalizedStay')}
          </p>
          <h1 className="font-serif text-2xl md:text-3xl mb-2">
            {villaName} — {GUEST_STAY.location}
          </h1>
          <p className="text-white/60 text-sm mb-6">
            {loading ? t('guest.loadingStay') : formatStayDates(checkIn, checkOut)}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={`tel:${GUEST_STAY.conciergePhone}`}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/15 text-white text-sm font-medium px-4 py-2.5 rounded-full transition-colors"
            >
              <Phone size={15} />
              {t('guest.callConcierge')}
            </a>
            <a
              href={`https://wa.me/${GUEST_STAY.conciergeWhatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 bg-gold hover:bg-gold/90 text-white text-sm font-semibold px-4 py-2.5 rounded-full transition-colors"
            >
              <MessageCircle size={15} />
              {t('guest.whatsappDirect')}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-6">
        <div className="flex gap-2 bg-white rounded-full border border-midnight/5 shadow-sm p-1.5 mb-8 overflow-x-auto">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap flex-1 text-sm font-semibold px-4 py-2.5 rounded-full transition-colors ${
                activeTab === tab.id
                  ? 'bg-midnight text-white'
                  : 'text-midnight/60 hover:text-midnight'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="pb-20">
          {activeTab === 'access' && (
            <AccessTab
              stay={stay}
              codesRevealed={codesRevealed}
              loading={loading}
              unlockAt={unlockAt}
            />
          )}
          {activeTab === 'concierge' && <ConciergeTab villaName={villaName} />}
          {activeTab === 'addresses' && <AddressBookTab />}
        </div>
      </div>
    </div>
  )
}
