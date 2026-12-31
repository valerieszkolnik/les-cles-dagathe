import { CheckCircle2, Sofa, Waves, Sun, BedDouble } from 'lucide-react'
import { CLEANING_REPORT } from '../../constants'

const ICONS = {
  'salon-sejour': Sofa,
  'piscine-plage': Waves,
  'terrasse-mer': Sun,
  'suite-parentale': BedDouble,
}

export default function CleaningReportCard() {
  return (
    <div className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6 md:p-8">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <h2 className="font-serif text-xl text-midnight">
          Rapport photo — Contrôle ménage
        </h2>
        <span className="inline-flex items-center gap-1.5 bg-olive/10 text-olive text-xs font-semibold px-3 py-1.5 rounded-full">
          <CheckCircle2 size={14} />
          {CLEANING_REPORT.validatedLabel}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {CLEANING_REPORT.checkpoints.map((point) => {
          const Icon = ICONS[point.id]
          return (
            <div
              key={point.id}
              className="rounded-xl border border-midnight/5 bg-linen/60 aspect-square flex flex-col items-center justify-center text-center p-3 gap-2"
            >
              <Icon size={24} className="text-gold" />
              <p className="text-xs font-semibold text-midnight leading-tight">
                {point.title}
              </p>
              <span className="text-[11px] text-olive font-medium">
                {point.status}
              </span>
            </div>
          )
        })}
      </div>

      <div className="bg-linen/60 rounded-xl p-4">
        <p className="text-xs uppercase tracking-wide text-midnight/50 font-semibold mb-1.5">
          Note de l'intendant
        </p>
        <p className="text-sm text-midnight/70 leading-relaxed">
          {CLEANING_REPORT.housekeeperNote}
        </p>
      </div>
    </div>
  )
}
