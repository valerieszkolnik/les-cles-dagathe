import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { Check, Loader2 } from 'lucide-react'
import { CONCIERGE_EXTRAS, GUEST_STAY, EMAILJS_CONFIG } from '../../constants'
import { supabase } from '../../lib/supabase'
import { useLanguage } from '../../i18n/LanguageContext'

const fieldClass =
  'w-full rounded-lg border border-[#E5DEC9] bg-white px-3 py-2 text-sm text-midnight placeholder:text-midnight/35 focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold transition-colors'

export default function ConciergeTab({ villaName }) {
  const { t } = useLanguage()
  const resolvedVillaName = villaName || GUEST_STAY.propertyName
  const [openId, setOpenId] = useState(null)
  const [fields, setFields] = useState({})
  const [status, setStatus] = useState({})

  const handleOpen = (id) => {
    setOpenId(id)
    setFields((f) => ({ ...f, [id]: f[id] || { name: '', contact: '' } }))
  }

  const handleFieldChange = (id, key, value) => {
    setFields((f) => ({ ...f, [id]: { ...f[id], [key]: value } }))
  }

  const handleConfirm = async (extra, copy) => {
    const data = fields[extra.id] || {}
    if (!data.name || !data.contact) return

    setStatus((s) => ({ ...s, [extra.id]: 'submitting' }))

    const templateParams = {
      subject: "Commande Extra VIP — Les Clés d'Agathé",
      type_demande: 'Commande Extra VIP',
      nom: data.name,
      contact: data.contact,
      email: '',
      to_email: '',
      quartier: '',
      type_bien: '',
      capacite: '',
      periode: '',
      revenus_nets_estimes: '',
      villa: resolvedVillaName,
      extra: copy.title,
      prix: copy.priceLabel,
    }

    // Sauvegarde silencieuse en base, en parallèle de l'envoi email :
    // une erreur Supabase ne doit jamais bloquer la confirmation voyageur.
    const savePromise = supabase
      .from('extra_requests')
      .insert({
        villa_name: resolvedVillaName,
        extra_title: copy.title,
        price_label: copy.priceLabel,
        guest_name: data.name,
        contact: data.contact,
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
      setStatus((s) => ({ ...s, [extra.id]: 'done' }))
    } catch {
      setStatus((s) => ({ ...s, [extra.id]: 'error' }))
    }
  }

  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {CONCIERGE_EXTRAS.map((extra) => {
        const copy = t(`guest.concierge.extras.${extra.id}`)
        const extraStatus = status[extra.id]
        const isDone = extraStatus === 'done'
        const isSubmitting = extraStatus === 'submitting'
        const isOpen = openId === extra.id
        const data = fields[extra.id] || { name: '', contact: '' }

        return (
          <div
            key={extra.id}
            className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-6 flex flex-col"
          >
            {!isDone && (
              <>
                <h3 className="font-serif text-lg text-midnight mb-1.5">
                  {copy.title}
                </h3>
                <p className="text-sm text-midnight/65 leading-relaxed flex-1">
                  {copy.description}
                </p>

                <div className="flex items-center justify-between mt-5">
                  <span className="text-sm font-semibold text-gold">
                    {copy.priceLabel}
                  </span>
                  {!isOpen && (
                    <button
                      type="button"
                      onClick={() => handleOpen(extra.id)}
                      className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-midnight hover:bg-midnight/90 text-linen transition-colors"
                    >
                      {t('guest.concierge.book')}
                    </button>
                  )}
                </div>
              </>
            )}

            {isOpen && !isDone && (
              <div className="mt-4 pt-4 border-t border-midnight/5 space-y-2.5">
                <input
                  type="text"
                  placeholder={t('guest.concierge.namePlaceholder')}
                  value={data.name}
                  onChange={(e) =>
                    handleFieldChange(extra.id, 'name', e.target.value)
                  }
                  className={fieldClass}
                />
                <input
                  type="text"
                  placeholder={t('guest.concierge.contactPlaceholder')}
                  value={data.contact}
                  onChange={(e) =>
                    handleFieldChange(extra.id, 'contact', e.target.value)
                  }
                  className={fieldClass}
                />
                {extraStatus === 'error' && (
                  <p className="text-xs text-red-600">
                    {t('guest.concierge.error')}
                  </p>
                )}
                <button
                  type="button"
                  disabled={isSubmitting || !data.name || !data.contact}
                  onClick={() => handleConfirm(extra, copy)}
                  className="w-full flex items-center justify-center gap-2 bg-midnight hover:bg-midnight/90 disabled:opacity-70 text-linen text-sm font-semibold py-2 rounded-lg transition-colors"
                >
                  {isSubmitting && <Loader2 size={14} className="animate-spin" />}
                  {isSubmitting
                    ? t('guest.concierge.sending')
                    : t('guest.concierge.confirm')}
                </button>
              </div>
            )}

            {isDone && (
              <div className="relative bg-linen border border-gold rounded-xl px-5 py-6 text-center flex-1 flex flex-col justify-center">
                <span className="inline-flex items-center justify-center gap-1.5 bg-olive/10 text-olive text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full mb-3 mx-auto">
                  <Check size={13} />
                  {t('guest.concierge.requestSent')}
                </span>
                <h3 className="font-serif text-base text-midnight mb-1.5">
                  {copy.title}
                </h3>
                <p className="text-xs text-midnight/60 leading-relaxed">
                  {t('guest.concierge.requestSentBodyPrefix')} {resolvedVillaName}.
                </p>
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
