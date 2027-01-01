import { useState } from 'react'
import { Check, ChevronDown, Clock, Copy, Lock, ShieldCheck } from 'lucide-react'
import { ACCESS_CODES, QUICK_GUIDES } from '../../constants'

const unlockFormatter = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  hour: '2-digit',
  minute: '2-digit',
})

function CodeCard({ label, value, masked }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // clipboard unavailable, ignore
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6">
      <p className="text-xs uppercase tracking-wide text-midnight/50 font-semibold mb-3">
        {label}
      </p>
      <div className="flex items-center justify-between gap-3">
        {masked ? (
          <span className="flex items-center gap-2 text-sm text-midnight/35 italic">
            <Lock size={14} />
            Verrouillé jusqu'à J-2
          </span>
        ) : (
          <span className="font-serif text-xl text-midnight">{value}</span>
        )}
        <button
          type="button"
          onClick={handleCopy}
          disabled={masked}
          className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
            copied
              ? 'bg-olive/10 text-olive'
              : 'bg-gold/10 text-gold hover:bg-gold/20'
          }`}
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copié' : 'Copier'}
        </button>
      </div>
    </div>
  )
}

function GuideAccordion({ guide }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-white rounded-2xl border border-midnight/5 shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between px-6 py-4 text-left"
      >
        <span className="font-serif text-base text-midnight">{guide.title}</span>
        <ChevronDown
          size={18}
          className={`text-midnight/40 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="px-6 pb-5 text-sm text-midnight/70 leading-relaxed">
          {guide.content}
        </div>
      )}
    </div>
  )
}

export default function AccessTab({ stay, codesRevealed, loading, unlockAt }) {
  const gateCode = stay?.gate_code || ACCESS_CODES.portal.value
  const wifiName = stay?.wifi_name
  const wifiPass = stay?.wifi_pass || ACCESS_CODES.wifi.value
  const depositStatus = stay?.deposit_status
  const isMasked = !loading && !codesRevealed

  return (
    <div className="space-y-8">
      {depositStatus && (
        <div className="flex items-center gap-2 bg-olive/10 border border-olive/20 text-olive text-xs font-semibold uppercase tracking-wide px-4 py-2.5 rounded-full w-fit">
          <ShieldCheck size={14} />
          Caution digitale : {depositStatus}
        </div>
      )}

      {isMasked && unlockAt && (
        <div className="relative bg-midnight text-white rounded-2xl border border-gold/30 p-6 flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center shrink-0">
            <Clock size={18} className="text-gold" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wide text-gold font-semibold mb-1.5">
              Codes d'accès — Sécurité J-2
            </p>
            <p className="text-sm text-white/80 leading-relaxed">
              Pour votre sécurité, le code du portail et le Wi-Fi se déverrouillent
              automatiquement{' '}
              <span className="font-semibold text-white">
                le {unlockFormatter.format(unlockAt)}
              </span>{' '}
              (48h avant votre arrivée).
            </p>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        <CodeCard
          label={ACCESS_CODES.portal.label}
          value={gateCode}
          masked={isMasked}
        />
        <CodeCard
          label={wifiName ? `Code Wi-Fi (${wifiName})` : ACCESS_CODES.wifi.label}
          value={wifiPass}
          masked={isMasked}
        />
      </div>

      <div>
        <p className="text-xs uppercase tracking-wide text-midnight/50 font-semibold mb-3">
          Guides rapides
        </p>
        <div className="space-y-3">
          {QUICK_GUIDES.map((guide) => (
            <GuideAccordion key={guide.id} guide={guide} />
          ))}
        </div>
      </div>
    </div>
  )
}
