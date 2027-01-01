import { useState } from 'react'
import { FileDown } from 'lucide-react'
import { NEIGHBORHOODS, CONCIERGE_TIERS, COMMISSION_RATE } from '../../constants'
import { generateMandatePdf } from '../../utils/generateMandatePdf'

const fieldClass =
  'w-full rounded-lg border border-[#E5DEC9] bg-white px-3 py-2.5 text-sm text-midnight placeholder:text-midnight/35 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors'

const labelClass =
  'block text-[11px] font-semibold uppercase tracking-[0.15em] text-midnight/60 mb-1.5'

const DEFAULT_FORM = {
  ownerName: '',
  ownerAddress: '',
  ownerEmail: '',
  ownerPhone: '',
  villaName: 'Villa Saint-Martin',
  neighborhood: NEIGHBORHOODS[0].label,
  villaAddress: "Cap d'Agde, 34300",
  capacity: 8,
  collection: CONCIERGE_TIERS[1].name,
  feeRate: Math.round(COMMISSION_RATE * 100),
  cleaningFee: 65,
  offSeasonMode: 'inclus',
  offSeasonFee: 150,
}

export default function MandatePdfTab() {
  const [form, setForm] = useState(DEFAULT_FORM)

  const update = (key, value) => setForm((f) => ({ ...f, [key]: value }))

  const handleGenerate = (e) => {
    e.preventDefault()

    const offSeasonOption =
      form.offSeasonMode === 'inclus'
        ? `Inclus (${form.collection})`
        : `${form.offSeasonFee} € / mois hors saison`

    generateMandatePdf({
      ownerName: form.ownerName,
      ownerAddress: form.ownerAddress,
      ownerEmail: form.ownerEmail,
      ownerPhone: form.ownerPhone,
      villaName: form.villaName,
      neighborhood: form.neighborhood,
      villaAddress: form.villaAddress,
      capacity: form.capacity,
      collection: form.collection,
      feeRate: form.feeRate,
      cleaningFee: form.cleaningFee,
      offSeasonOption,
    })
  }

  return (
    <form
      onSubmit={handleGenerate}
      className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6 space-y-6"
    >
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold mb-3">
          Mandant (Propriétaire)
        </p>
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Nom complet</label>
            <input
              type="text"
              required
              placeholder="ex. Jean Dupont"
              value={form.ownerName}
              onChange={(e) => update('ownerName', e.target.value)}
              className={fieldClass}
            />
          </div>
          <div>
            <label className={labelClass}>Adresse fiscale</label>
            <input
              type="text"
              required
              placeholder="12 rue des Lilas, 75001 Paris"
              value={form.ownerAddress}
              onChange={(e) => update('ownerAddress', e.target.value)}
              className={fieldClass}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Email</label>
              <input
                type="email"
                required
                value={form.ownerEmail}
                onChange={(e) => update('ownerEmail', e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass}>Téléphone</label>
              <input
                type="tel"
                required
                value={form.ownerPhone}
                onChange={(e) => update('ownerPhone', e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold mb-3">
          Bien confié
        </p>
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Nom de la villa</label>
            <input
              type="text"
              required
              value={form.villaName}
              onChange={(e) => update('villaName', e.target.value)}
              className={fieldClass}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Quartier</label>
              <select
                value={form.neighborhood}
                onChange={(e) => update('neighborhood', e.target.value)}
                className={fieldClass}
              >
                {NEIGHBORHOODS.map((n) => (
                  <option key={n.id} value={n.label}>
                    {n.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Capacité (couchages)</label>
              <input
                type="number"
                min="1"
                required
                value={form.capacity}
                onChange={(e) => update('capacity', e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>
          <div>
            <label className={labelClass}>Adresse au Cap d'Agde</label>
            <input
              type="text"
              required
              value={form.villaAddress}
              onChange={(e) => update('villaAddress', e.target.value)}
              className={fieldClass}
            />
          </div>
        </div>
      </div>

      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-gold mb-3">
          Conditions
        </p>
        <div className="space-y-3">
          <div>
            <label className={labelClass}>Collection</label>
            <select
              value={form.collection}
              onChange={(e) => update('collection', e.target.value)}
              className={fieldClass}
            >
              {CONCIERGE_TIERS.map((tier) => (
                <option key={tier.id} value={tier.name}>
                  {tier.name}
                </option>
              ))}
            </select>
          </div>

          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Taux d'honoraires (% HT)</label>
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                required
                value={form.feeRate}
                onChange={(e) => update('feeRate', e.target.value)}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass}>Forfait ménage voyageur (€)</label>
              <input
                type="number"
                min="0"
                required
                value={form.cleaningFee}
                onChange={(e) => update('cleaningFee', e.target.value)}
                className={fieldClass}
              />
            </div>
          </div>

          <div>
            <label className={labelClass}>Intendance hors saison</label>
            <div className="flex gap-2 mb-2">
              <button
                type="button"
                onClick={() => update('offSeasonMode', 'inclus')}
                className={`flex-1 text-xs font-semibold py-2 rounded-full transition-colors ${
                  form.offSeasonMode === 'inclus'
                    ? 'bg-midnight text-linen'
                    : 'bg-linen text-midnight/60 border border-midnight/10'
                }`}
              >
                Inclus
              </button>
              <button
                type="button"
                onClick={() => update('offSeasonMode', 'tarif')}
                className={`flex-1 text-xs font-semibold py-2 rounded-full transition-colors ${
                  form.offSeasonMode === 'tarif'
                    ? 'bg-midnight text-linen'
                    : 'bg-linen text-midnight/60 border border-midnight/10'
                }`}
              >
                Tarif mensuel
              </button>
            </div>
            {form.offSeasonMode === 'tarif' && (
              <input
                type="number"
                min="0"
                placeholder="Montant mensuel (€)"
                value={form.offSeasonFee}
                onChange={(e) => update('offSeasonFee', e.target.value)}
                className={fieldClass}
              />
            )}
          </div>
        </div>
      </div>

      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 bg-midnight hover:bg-midnight/90 text-gold font-semibold py-3 rounded-lg transition-colors"
      >
        <FileDown size={16} />
        Télécharger le Mandat PDF prêt à signer
      </button>
    </form>
  )
}
