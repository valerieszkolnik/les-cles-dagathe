import { useEffect, useState } from 'react'
import { CheckCircle2, Sofa, Waves, Sun, BedDouble, Utensils, X } from 'lucide-react'
import { CLEANING_REPORT, CLEANING_CHECKLIST_ITEMS } from '../../constants'
import { supabase } from '../../lib/supabase'
import { useLanguage } from '../../i18n/LanguageContext'

const ICONS = {
  'salon-sejour': Sofa,
  'piscine-plage': Waves,
  'terrasse-mer': Sun,
  'suite-parentale': BedDouble,
  'cuisine-electromenagers': Utensils,
}

function PhotoLightbox({ url, onClose, alt }) {
  return (
    <div
      className="fixed inset-0 h-dvh w-screen z-[100] bg-midnight/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
      >
        <X size={18} />
      </button>
      <img
        src={url}
        alt={alt}
        onClick={(e) => e.stopPropagation()}
        className="max-w-full max-h-full rounded-xl object-contain"
      />
    </div>
  )
}

export default function CleaningReportCard({ villaSlug }) {
  const { t, localeTag } = useLanguage()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [lightboxUrl, setLightboxUrl] = useState(null)

  const timestampFormatter = new Intl.DateTimeFormat(localeTag, {
    day: 'numeric',
    month: 'long',
    hour: '2-digit',
    minute: '2-digit',
  })

  useEffect(() => {
    let active = true

    supabase
      .from('cleaning_reports')
      .select('*')
      .eq('villa_slug', villaSlug)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle()
      .then(({ data }) => {
        if (active) {
          setReport(data)
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [villaSlug])

  const checklist = report?.checklist || CLEANING_REPORT.checkpoints
  const note = report?.note || t('owner.cleaning.defaultNote')
  const photoUrls = report?.photo_urls || []
  const validatedLabel = report
    ? `${t('owner.cleaning.validatedPrefix')} — ${timestampFormatter.format(new Date(report.created_at))}`
    : t('owner.cleaning.defaultValidatedLabel')

  return (
    <div className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6 md:p-8">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h2 className="font-serif text-xl text-midnight">{t('owner.cleaning.title')}</h2>
        {!loading && (
          <span className="inline-flex items-center gap-1.5 bg-olive/10 text-olive text-xs font-semibold px-3 py-1.5 rounded-full">
            <CheckCircle2 size={14} />
            {validatedLabel}
          </span>
        )}
      </div>

      {photoUrls.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-6">
          {photoUrls.map((url) => (
            <button
              key={url}
              type="button"
              onClick={() => setLightboxUrl(url)}
              className="aspect-square rounded-xl overflow-hidden border border-midnight/5"
            >
              <img
                src={url}
                alt={t('owner.cleaning.title')}
                className="w-full h-full object-cover hover:scale-105 transition-transform"
              />
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
          {CLEANING_CHECKLIST_ITEMS.map((item) => {
            const Icon = ICONS[item.id]
            const entry = checklist.find((c) => c.id === item.id)
            const ok = entry ? entry.ok !== false : true
            return (
              <div
                key={item.id}
                className="rounded-xl border border-midnight/5 bg-linen/60 aspect-square flex flex-col items-center justify-center text-center p-3 gap-2"
              >
                <Icon size={24} className={ok ? 'text-gold' : 'text-red-400'} />
                <p className="text-xs font-semibold text-midnight leading-tight">
                  {t(`owner.cleaning.checklist.${item.id}`)}
                </p>
                <span
                  className={`text-[11px] font-medium ${ok ? 'text-olive' : 'text-red-500'}`}
                >
                  {ok ? t('owner.cleaning.conform') : t('owner.cleaning.toReview')}
                </span>
              </div>
            )
          })}
        </div>
      )}

      {photoUrls.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          {CLEANING_CHECKLIST_ITEMS.map((item) => {
            const entry = checklist.find((c) => c.id === item.id)
            const ok = entry ? entry.ok !== false : true
            return (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-lg bg-linen/60 px-3 py-2"
              >
                <span className="text-xs text-midnight/70 leading-tight">
                  {t(`owner.cleaning.checklist.${item.id}`)}
                </span>
                <span
                  className={`text-[10px] font-semibold shrink-0 ${ok ? 'text-olive' : 'text-red-500'}`}
                >
                  {ok ? t('owner.cleaning.conform') : t('owner.cleaning.toReview')}
                </span>
              </div>
            )
          })}
        </div>
      )}

      <div className="bg-linen/60 rounded-xl p-4">
        <p className="text-xs uppercase tracking-wide text-midnight/50 font-semibold mb-1.5">
          {t('owner.cleaning.noteLabel')}
        </p>
        <p className="text-sm text-midnight/70 leading-relaxed">{note}</p>
      </div>

      {lightboxUrl && (
        <PhotoLightbox
          url={lightboxUrl}
          onClose={() => setLightboxUrl(null)}
          alt={t('owner.cleaning.title')}
        />
      )}
    </div>
  )
}
