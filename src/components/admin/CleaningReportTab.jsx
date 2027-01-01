import { useEffect, useState } from 'react'
import { Camera, Check, Loader2, X } from 'lucide-react'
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
  const [photos, setPhotos] = useState([])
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

  useEffect(() => {
    return () => {
      photos.forEach((photo) => URL.revokeObjectURL(photo.previewUrl))
    }
  }, [photos])

  const toggleItem = (id) =>
    setChecklistState((s) => ({ ...s, [id]: !s[id] }))

  const handlePhotosChange = (e) => {
    const files = Array.from(e.target.files || [])
    const newPhotos = files.map((file) => ({
      file,
      previewUrl: URL.createObjectURL(file),
    }))
    setPhotos((prev) => [...prev, ...newPhotos])
    e.target.value = ''
  }

  const removePhoto = (index) => {
    setPhotos((prev) => {
      URL.revokeObjectURL(prev[index].previewUrl)
      return prev.filter((_, i) => i !== index)
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError(false)

    try {
      const photoUrls = []
      for (const photo of photos) {
        const path = `${villaSlug}/${Date.now()}-${photo.file.name}`
        const { error: uploadError } = await supabase.storage
          .from('cleaning-photos')
          .upload(path, photo.file)
        if (uploadError) throw uploadError

        const { data: publicData } = supabase.storage
          .from('cleaning-photos')
          .getPublicUrl(path)
        photoUrls.push(publicData.publicUrl)
      }

      const checklist = CLEANING_CHECKLIST_ITEMS.map((item) => ({
        id: item.id,
        label: item.label,
        ok: checklistState[item.id],
      }))

      const { error: insertError } = await supabase.from('cleaning_reports').insert({
        villa_slug: villaSlug,
        checklist,
        photo_urls: photoUrls,
        note: note || null,
      })
      if (insertError) throw insertError

      setPublished(true)
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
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
            setPhotos([])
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
        <label className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-midnight/60 mb-3">
          Photos du contrôle
        </label>

        <label className="flex items-center justify-center gap-2 border border-dashed border-midnight/25 rounded-lg py-6 cursor-pointer hover:bg-linen/60 transition-colors">
          <Camera size={18} className="text-gold" />
          <span className="text-sm text-midnight/70 font-medium">
            Ajouter des photos
          </span>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotosChange}
            className="hidden"
          />
        </label>

        {photos.length > 0 && (
          <div className="grid grid-cols-3 gap-2 mt-3">
            {photos.map((photo, index) => (
              <div key={photo.previewUrl} className="relative aspect-square">
                <img
                  src={photo.previewUrl}
                  alt=""
                  className="w-full h-full object-cover rounded-lg"
                />
                <button
                  type="button"
                  onClick={() => removePhoto(index)}
                  className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-midnight text-white flex items-center justify-center"
                >
                  <X size={11} />
                </button>
              </div>
            ))}
          </div>
        )}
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
