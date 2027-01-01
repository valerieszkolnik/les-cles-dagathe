import { useEffect, useState } from 'react'
import { Check, Copy, Loader2 } from 'lucide-react'
import { COMMISSION_RATE } from '../../constants'
import { supabase } from '../../lib/supabase'

const fieldClass =
  'w-full rounded-lg border border-[#E5DEC9] bg-white px-3 py-2.5 text-sm text-midnight placeholder:text-midnight/35 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors'

const labelClass =
  'block text-[11px] font-semibold uppercase tracking-[0.15em] text-midnight/60 mb-1.5'

const currency = new Intl.NumberFormat('fr-FR', {
  style: 'currency',
  currency: 'EUR',
  maximumFractionDigits: 0,
})

const EMPTY_FORM = {
  villaSlug: '',
  accessCode: '',
  guestLabel: '',
  checkin: '',
  checkout: '',
  gateCode: '',
  wifiName: '',
  wifiPass: '',
  depositStatus: 'En attente',
  grossAmount: '',
}

function magicLink(accessCode) {
  const base = `${window.location.origin}${import.meta.env.BASE_URL}`
  return `${base}?sejour=${accessCode}`
}

export default function CreateStayTab() {
  const [properties, setProperties] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(false)
  const [createdCode, setCreatedCode] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    supabase
      .from('properties')
      .select('*')
      .then(({ data }) => {
        if (data?.length) {
          setProperties(data)
          setForm((f) => ({ ...f, villaSlug: data[0].villa_slug }))
        }
      })
  }, [])

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const netAmount = form.grossAmount
    ? Math.round(Number(form.grossAmount) * (1 - COMMISSION_RATE))
    : 0

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return
    setSubmitting(true)
    setError(false)

    const accessCode = form.accessCode.trim().toUpperCase()
    const property = properties.find((p) => p.villa_slug === form.villaSlug)

    try {
      const { error: stayError } = await supabase.from('stays').upsert(
        {
          access_code: accessCode,
          villa_name: property?.villa_name || form.villaSlug,
          checkin: form.checkin,
          checkout: form.checkout,
          gate_code: form.gateCode,
          wifi_name: form.wifiName,
          wifi_pass: form.wifiPass,
          deposit_status: form.depositStatus,
        },
        { onConflict: 'access_code' },
      )
      if (stayError) throw stayError

      const { error: bookingError } = await supabase.from('bookings_calendar').insert({
        villa_slug: form.villaSlug,
        start_date: form.checkin.slice(0, 10),
        end_date: form.checkout.slice(0, 10),
        type: 'voyageur',
        guest_label: form.guestLabel,
        net_amount: netAmount,
      })
      if (bookingError) throw bookingError

      setCreatedCode(accessCode)
      setForm((f) => ({ ...EMPTY_FORM, villaSlug: f.villaSlug }))
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  const handleCopyLink = async () => {
    const message = `Bonjour, voici votre espace séjour personnalisé Les Clés d'Agathé : ${magicLink(
      createdCode,
    )}`
    try {
      await navigator.clipboard.writeText(message)
    } catch {
      // clipboard unavailable, ignore
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  if (createdCode) {
    return (
      <div className="bg-linen border border-gold rounded-2xl p-6 text-center">
        <span className="inline-flex items-center gap-1.5 bg-olive/10 text-olive text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-4">
          <Check size={13} />
          Séjour créé
        </span>
        <h3 className="font-serif text-lg text-midnight mb-2">
          Code séjour : {createdCode}
        </h3>
        <p className="text-sm text-midnight/65 mb-5">
          Le séjour a été ajouté au calendrier et à l'Espace Voyageur.
        </p>
        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-2 bg-midnight hover:bg-midnight/90 text-linen text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
        >
          {copied ? <Check size={15} /> : <Copy size={15} />}
          {copied ? 'Lien copié' : 'Copier le lien WhatsApp voyageur'}
        </button>
        <button
          type="button"
          onClick={() => setCreatedCode(null)}
          className="block mx-auto mt-4 text-xs text-midnight/50 hover:text-midnight underline"
        >
          Créer un autre séjour
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6 space-y-4">
      <div>
        <label className={labelClass}>Villa</label>
        <select
          value={form.villaSlug}
          onChange={(e) => update('villaSlug', e.target.value)}
          className={fieldClass}
        >
          {properties.map((p) => (
            <option key={p.villa_slug} value={p.villa_slug}>
              {p.villa_name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Code séjour</label>
          <input
            type="text"
            required
            placeholder="ex. DUBREUIL27"
            value={form.accessCode}
            onChange={(e) => update('accessCode', e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass}>Nom du voyageur</label>
          <input
            type="text"
            required
            placeholder="Famille Dubreuil"
            value={form.guestLabel}
            onChange={(e) => update('guestLabel', e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Arrivée</label>
          <input
            type="datetime-local"
            required
            value={form.checkin}
            onChange={(e) => update('checkin', e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass}>Départ</label>
          <input
            type="datetime-local"
            required
            value={form.checkout}
            onChange={(e) => update('checkout', e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Code portail / boîte à clés</label>
          <input
            type="text"
            required
            value={form.gateCode}
            onChange={(e) => update('gateCode', e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass}>Statut caution</label>
          <select
            value={form.depositStatus}
            onChange={(e) => update('depositStatus', e.target.value)}
            className={fieldClass}
          >
            <option value="En attente">En attente</option>
            <option value="Validée">Validée</option>
          </select>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className={labelClass}>Nom réseau Wi-Fi</label>
          <input
            type="text"
            required
            value={form.wifiName}
            onChange={(e) => update('wifiName', e.target.value)}
            className={fieldClass}
          />
        </div>
        <div>
          <label className={labelClass}>Mot de passe Wi-Fi</label>
          <input
            type="text"
            required
            value={form.wifiPass}
            onChange={(e) => update('wifiPass', e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>
          Montant brut du séjour (€) — net calculé à {Math.round((1 - COMMISSION_RATE) * 100)} %
        </label>
        <input
          type="number"
          required
          min="0"
          value={form.grossAmount}
          onChange={(e) => update('grossAmount', e.target.value)}
          className={fieldClass}
        />
        {form.grossAmount && (
          <p className="text-xs text-gold font-semibold mt-1.5">
            Net propriétaire estimé : {currency.format(netAmount)}
          </p>
        )}
      </div>

      {error && (
        <p className="text-xs text-red-600">Une erreur est survenue, merci de réessayer.</p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 bg-midnight hover:bg-midnight/90 disabled:opacity-70 text-linen font-semibold py-3 rounded-lg transition-colors"
      >
        {submitting && <Loader2 size={16} className="animate-spin" />}
        {submitting ? 'Création…' : 'Créer le séjour'}
      </button>
    </form>
  )
}
