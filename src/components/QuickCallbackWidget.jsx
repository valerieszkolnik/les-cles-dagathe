import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Phone, X, Check, Loader2 } from 'lucide-react'
import { EMAILJS_CONFIG } from '../constants'
import { supabase } from '../lib/supabase'
import { useLanguage } from '../i18n/LanguageContext'

const fieldClass =
  'w-full rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-sm text-midnight placeholder:text-midnight/35 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors'

export default function QuickCallbackWidget() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [phone, setPhone] = useState('')
  const [slot, setSlot] = useState('asap')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState(false)

  const slots = t('quickCallback.slots')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!phone || submitting) return

    setSubmitting(true)
    setError(false)

    const slotLabel = slots[slot]

    const templateParams = {
      subject: 'Demande de Rappel Express — Les Clés d\'Agathé',
      type_demande: 'Rappel Express',
      nom: 'Rappel Express (Widget)',
      contact: phone,
      email: '',
      to_email: '',
      quartier: '',
      type_bien: '',
      capacite: '',
      periode: slotLabel,
      revenus_nets_estimes: '',
      villa: '',
      extra: '',
      prix: '',
    }

    const savePromise = supabase
      .from('owner_leads')
      .insert({
        name: 'Rappel Express (Widget)',
        phone,
        email: '',
        periode: slotLabel,
      })
      .then(() => {})
      .catch(() => {})

    const emailPromise = Promise.all([
      emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.adminTemplateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey },
      ),
      emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.clientTemplateId,
        templateParams,
        { publicKey: EMAILJS_CONFIG.publicKey },
      ),
    ])

    try {
      await Promise.all([savePromise, emailPromise])
      setSubmitted(true)
    } catch {
      setError(true)
    } finally {
      setSubmitting(false)
    }
  }

  const handleClose = () => {
    setOpen(false)
    setSubmitted(false)
    setPhone('')
    setSlot('asap')
    setError(false)
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="fixed z-40 right-4 bottom-20 md:right-8 md:bottom-8 flex items-center gap-2 bg-midnight hover:bg-midnight/90 text-white text-sm font-semibold pl-4 pr-5 py-3 rounded-full shadow-xl shadow-midnight/20 transition-colors"
        >
          <Phone size={16} className="text-gold" />
          {t('quickCallback.floatingLabel')}
        </button>
      )}

      {open && (
        <div className="fixed z-40 right-4 left-4 bottom-20 md:left-auto md:right-8 md:bottom-8 md:w-80">
          <div className="bg-white rounded-2xl border border-midnight/10 shadow-2xl shadow-midnight/20 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif text-lg text-midnight">
                {t('quickCallback.title')}
              </h3>
              <button
                type="button"
                onClick={handleClose}
                aria-label={t('quickCallback.close')}
                className="w-7 h-7 rounded-full flex items-center justify-center text-midnight/40 hover:text-midnight hover:bg-midnight/5 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-4">
                <span className="inline-flex items-center gap-1.5 bg-olive/10 text-olive text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-3">
                  <Check size={13} />
                  {t('quickCallback.confirmed')}
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <p className="text-xs text-midnight/60 leading-relaxed">
                  {t('quickCallback.subtitle')}
                </p>
                <input
                  type="tel"
                  required
                  autoFocus
                  placeholder={t('simulator.phonePlaceholder')}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className={fieldClass}
                />
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-midnight/60 mb-2">
                    {t('quickCallback.slotLabel')}
                  </label>
                  <div className="flex flex-col gap-2">
                    {Object.entries(slots).map(([slotId, label]) => (
                      <button
                        key={slotId}
                        type="button"
                        onClick={() => setSlot(slotId)}
                        className={`text-sm text-left px-3 py-2 rounded-lg border transition-colors ${
                          slot === slotId
                            ? 'border-gold bg-gold/10 text-midnight font-semibold'
                            : 'border-[#E5DEC9] text-midnight/70 hover:border-gold/50'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                {error && (
                  <p className="text-xs text-red-600">{t('simulator.formError')}</p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full flex items-center justify-center gap-2 bg-midnight hover:bg-midnight/90 disabled:opacity-70 text-linen font-semibold py-2.5 rounded-lg transition-colors"
                >
                  {submitting && <Loader2 size={14} className="animate-spin" />}
                  {submitting ? t('quickCallback.sending') : t('quickCallback.submit')}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}
