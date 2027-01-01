import { useEffect, useState } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { CLEANING_CHECKLIST_ITEMS } from '../../constants'
import { supabase } from '../../lib/supabase'

function initialChecklist() {
  return CLEANING_CHECKLIST_ITEMS.reduce(
    (acc, item) => ({ ...acc, [item.id]: true }),
    {},
  )
}

export default function CleaningReportTab() {
  const [properties, setProperties] = useState([])
  const [villaSlug, setVillaSlug] = useState('')
  const [checklistState, setChecklistState] = useState(initialChecklist)
  const [note, setNote] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [published, setPublished] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    supabase
      .from('properties')
      .select('*')
      .then(({ data }) => {
        if (data?.length) {
          setProperties(data)
          setVillaSlug(data[0].villa_slug)
        }
      })
  }, [])

  const toggleItem = (id) =>
    setChecklistState((s) => ({ ...s, [id]: !s[id] }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError(false)

    const checklist = CLEANING_CHECKLIST_ITEMS.map((item) => ({
      id: item.id,
      label: item.label,
      ok: checklistState[item.id],
    }))

    const { error: insertError } = await supabase.from('cleaning_reports').insert({
      villa_slug: villaSlug,
      checklist,
      note: note || null,
    })

    if (insertError) {
      setError(true)
    } else {
      setPublished(true)
    }
    setSubmitting(false)
  }

  if (published) {
    return (
      <div className="bg-linen border border-gold rounded-2xl p-6 text-center">
        <span className="inline-flex items-center gap-1.5 bg-olive/10 text-olive text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
          <Check size={13} />
          Rapport publié
        </span>
        <h3 className="font-serif text-lg text-midnight mb-2">
          Visible immédiatement côté Espace Propriétaire
        </h3>
        <button
          type="button"
          onClick={() => {
            setPublished(false)
            setChecklistState(initialChecklist())
            setNote('')
          }}
          className="text-xs text-midnight/50 hover:text-midnight underline"
        >
          Publier un autre rapport
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6 space-y-5">
      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-midnight/60 mb-1.5">
          Villa
        </label>
        <select
          value={villaSlug}
          onChange={(e) => setVillaSlug(e.target.value)}
          className="w-full rounded-lg border border-[#E5DEC9] bg-white px-3 py-2.5 text-sm text-midnight focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
        >
          {properties.map((p) => (
            <option key={p.villa_slug} value={p.villa_slug}>
              {p.villa_name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-midnight/60 mb-3">
          Checklist qualité
        </p>
        <div className="space-y-2">
          {CLEANING_CHECKLIST_ITEMS.map((item) => {
            const checked = checklistState[item.id]
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                className="w-full flex items-center justify-between gap-3 rounded-lg border border-midnight/10 px-4 py-3 text-left transition-colors hover:bg-linen/60"
              >
                <span className="text-sm text-midnight">{item.label}</span>
                <span
                  className={`flex items-center justify-center w-6 h-6 rounded-full border-2 transition-colors ${
                    checked
                      ? 'bg-olive border-olive text-white'
                      : 'border-midnight/20 text-transparent'
                  }`}
                >
                  <Check size={14} />
                </span>
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-midnight/60 mb-1.5">
          Note de l'intendant
        </label>
        <textarea
          rows={3}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="RAS, aucun dommage constaté…"
          className="w-full rounded-lg border border-[#E5DEC9] bg-white px-3 py-2.5 text-sm text-midnight placeholder:text-midnight/35 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors resize-none"
        />
      </div>

      {error && (
        <p className="text-xs text-red-600">Une erreur est survenue, merci de réessayer.</p>
      )}

      <button
        type="submit"
        disabled={submitting || !villaSlug}
        className="w-full flex items-center justify-center gap-2 bg-midnight hover:bg-midnight/90 disabled:opacity-70 text-linen font-semibold py-3 rounded-lg transition-colors"
      >
        {submitting && <Loader2 size={16} className="animate-spin" />}
        {submitting ? 'Publication…' : 'Publier le rapport'}
      </button>
    </form>
  )
}
