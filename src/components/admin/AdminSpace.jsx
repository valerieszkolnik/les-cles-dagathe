import { useState } from 'react'
import { ArrowLeft, Lock } from 'lucide-react'
import { BRAND_NAME, ADMIN_PIN } from '../../constants'
import CreateStayTab from './CreateStayTab'
import ExtrasValidationTab from './ExtrasValidationTab'
import CleaningReportTab from './CleaningReportTab'
import MandatePdfTab from './MandatePdfTab'

const TABS = [
  { id: 'create-stay', label: 'Créer séjour' },
  { id: 'extras', label: 'Extras VIP' },
  { id: 'cleaning', label: 'Ménage' },
  { id: 'mandate', label: 'Mandat PDF' },
]

function PinGate({ onUnlock, onBack }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (pin === ADMIN_PIN) {
      onUnlock()
    } else {
      setError(true)
      setPin('')
    }
  }

  return (
    <div className="min-h-screen bg-midnight flex flex-col items-center justify-center px-6">
      <button
        type="button"
        onClick={onBack}
        className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-6 self-start max-w-xs w-full mx-auto"
      >
        <ArrowLeft size={16} />
        Retour à la vitrine
      </button>

      <div className="max-w-xs w-full bg-white rounded-2xl border border-gold/30 p-8 text-center">
        <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5">
          <Lock size={20} className="text-gold" />
        </div>
        <p className="uppercase tracking-[0.2em] text-xs text-gold font-semibold mb-2">
          {BRAND_NAME}
        </p>
        <h1 className="font-serif text-lg text-midnight mb-6">Tour de Contrôle</h1>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="password"
            inputMode="numeric"
            autoFocus
            placeholder="Code PIN"
            value={pin}
            onChange={(e) => setPin(e.target.value)}
            className="w-full rounded-lg border border-[#E5DEC9] bg-white px-4 py-3 text-center text-lg tracking-[0.4em] text-midnight focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors"
          />
          {error && (
            <p className="text-xs text-red-600">Code incorrect, merci de réessayer.</p>
          )}
          <button
            type="submit"
            className="w-full bg-midnight hover:bg-midnight/90 text-linen font-semibold py-3 rounded-lg transition-colors"
          >
            Déverrouiller
          </button>
        </form>
      </div>
    </div>
  )
}

export default function AdminSpace({ onBack }) {
  const [unlocked, setUnlocked] = useState(false)
  const [activeTab, setActiveTab] = useState('create-stay')

  if (!unlocked) {
    return <PinGate onUnlock={() => setUnlocked(true)} onBack={onBack} />
  }

  return (
    <div className="min-h-screen bg-linen">
      <div className="bg-midnight text-white">
        <div className="max-w-3xl mx-auto px-6 pt-6 pb-8">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            Retour à la vitrine
          </button>

          <p className="uppercase tracking-[0.25em] text-xs text-gold font-semibold mb-2">
            {BRAND_NAME}
          </p>
          <h1 className="font-serif text-xl md:text-2xl">Tour de Contrôle Intendant</h1>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 -mt-5">
        <div className="flex gap-2 bg-white rounded-full border border-midnight/5 shadow-sm p-1.5 mb-6 overflow-x-auto">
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

        <div className="pb-16">
          {activeTab === 'create-stay' && <CreateStayTab />}
          {activeTab === 'extras' && <ExtrasValidationTab />}
          {activeTab === 'cleaning' && <CleaningReportTab />}
          {activeTab === 'mandate' && <MandatePdfTab />}
        </div>
      </div>
    </div>
  )
}
