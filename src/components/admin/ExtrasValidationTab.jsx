import { useEffect, useState } from 'react'
import { Check, Loader2, X } from 'lucide-react'
import { supabase } from '../../lib/supabase'

const dateFormatter = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
})

const STATUS_STYLES = {
  'En attente': 'bg-midnight/10 text-midnight/60',
  Confirmé: 'bg-olive/10 text-olive',
  Refusé: 'bg-red-50 text-red-500',
}

export default function ExtrasValidationTab() {
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [updatingId, setUpdatingId] = useState(null)

  const fetchRequests = async () => {
    const { data } = await supabase
      .from('extra_requests')
      .select('*')
      .order('created_at', { ascending: false })
    setRequests(data || [])
    setLoading(false)
  }

  useEffect(() => {
    fetchRequests()
  }, [])

  const handleUpdate = async (id, status) => {
    setUpdatingId(id)
    await supabase.from('extra_requests').update({ status }).eq('id', id)
    await fetchRequests()
    setUpdatingId(null)
  }

  if (loading) {
    return <p className="text-sm text-midnight/50">Chargement des demandes…</p>
  }

  if (requests.length === 0) {
    return <p className="text-sm text-midnight/50">Aucune demande d'extra pour le moment.</p>
  }

  return (
    <div className="space-y-3">
      {requests.map((req) => (
        <div
          key={req.id}
          className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-5"
        >
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <p className="text-sm font-semibold text-midnight">{req.extra_title}</p>
              <p className="text-xs text-midnight/50">
                {req.villa_name} · {req.guest_name} · {req.contact}
              </p>
            </div>
            <span
              className={`text-xs font-semibold px-3 py-1.5 rounded-full shrink-0 ${
                STATUS_STYLES[req.status] || STATUS_STYLES['En attente']
              }`}
            >
              {req.status}
            </span>
          </div>

          <div className="flex items-center justify-between mt-3">
            <span className="text-xs text-midnight/40">
              {dateFormatter.format(new Date(req.created_at))} · {req.price_label}
            </span>

            {req.status === 'En attente' && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={updatingId === req.id}
                  onClick={() => handleUpdate(req.id, 'Refusé')}
                  className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full border border-midnight/15 text-midnight/60 hover:bg-midnight/5 transition-colors disabled:opacity-50"
                >
                  <X size={13} />
                  Refuser
                </button>
                <button
                  type="button"
                  disabled={updatingId === req.id}
                  onClick={() => handleUpdate(req.id, 'Confirmé')}
                  className="flex items-center gap-1 text-xs font-semibold px-3 py-1.5 rounded-full bg-midnight hover:bg-midnight/90 text-linen transition-colors disabled:opacity-50"
                >
                  {updatingId === req.id ? (
                    <Loader2 size={13} className="animate-spin" />
                  ) : (
                    <Check size={13} />
                  )}
                  Valider
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
