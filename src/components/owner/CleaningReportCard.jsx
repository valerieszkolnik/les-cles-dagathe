import { useEffect, useState } from 'react'
import { CheckCircle2, Sofa, Waves, Sun, BedDouble, Utensils } from 'lucide-react'
import { CLEANING_REPORT, CLEANING_CHECKLIST_ITEMS } from '../../constants'
import { supabase } from '../../lib/supabase'

const ICONS = {
  'salon-sejour': Sofa,
  'piscine-plage': Waves,
  'terrasse-mer': Sun,
  'suite-parentale': BedDouble,
  'cuisine-electromenagers': Utensils,
}

const timestampFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
})

export default function CleaningReportCard({ villaSlug }) {
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)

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
  const note = report?.note || CLEANING_REPORT.housekeeperNote
  const validatedLabel = report
    ? `Contrôle validé — ${timestampFormatter.format(new Date(report.created_at))}`
    : CLEANING_REPORT.validatedLabel

  return (
    <div className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6 md:p-8">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h2 className="font-serif text-xl text-midnight">
          Rapport photo — Contrôle ménage
        </h2>
        {!loading && (
          <span className="inline-flex items-center gap-1.5 bg-olive/10 text-olive text-xs font-semibold px-3 py-1.5 rounded-full">
            <CheckCircle2 size={14} />
            {validatedLabel}
          </span>
        )}
      </div>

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
                {item.label}
              </p>
              <span
                className={`text-[11px] font-medium ${ok ? 'text-olive' : 'text-red-500'}`}
              >
                {ok ? 'Conforme' : 'À revoir'}
              </span>
            </div>
          )
        })}
      </div>

      <div className="bg-linen/60 rounded-xl p-4">
        <p className="text-xs uppercase tracking-wide text-midnight/50 font-semibold mb-1.5">
          Note de l'intendant
        </p>
        <p className="text-sm text-midnight/70 leading-relaxed">{note}</p>
      </div>
    </div>
  )
}
