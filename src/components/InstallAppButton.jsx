import { useEffect, useState } from 'react'
import { Download, Share, SquarePlus, X } from 'lucide-react'

function isStandalone() {
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true
  )
}

function isIOS() {
  return /iphone|ipad|ipod/i.test(window.navigator.userAgent)
}

export default function InstallAppButton() {
  const [standalone, setStandalone] = useState(false)
  const [deferredPrompt, setDeferredPrompt] = useState(null)
  const [showIOSModal, setShowIOSModal] = useState(false)

  useEffect(() => {
    setStandalone(isStandalone())

    const handleBeforeInstall = (event) => {
      event.preventDefault()
      setDeferredPrompt(event)
    }
    window.addEventListener('beforeinstallprompt', handleBeforeInstall)

    const handleInstalled = () => setDeferredPrompt(null)
    window.addEventListener('appinstalled', handleInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall)
      window.removeEventListener('appinstalled', handleInstalled)
    }
  }, [])

  if (standalone) return null

  const handleClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt()
      await deferredPrompt.userChoice
      setDeferredPrompt(null)
      return
    }

    if (isIOS()) {
      setShowIOSModal(true)
      return
    }

    setShowIOSModal(true)
  }

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-midnight/50 hover:text-midnight/80 transition-colors"
      >
        <Download size={14} />
        Installer l'app
      </button>

      {showIOSModal && (
        <div
          className="fixed inset-0 h-dvh w-screen z-[100] bg-midnight/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-4"
          onClick={() => setShowIOSModal(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl"
          >
            <div className="flex items-start justify-between mb-5">
              <h3 className="font-serif text-lg text-midnight">
                Installer l'application
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                className="text-midnight/40 hover:text-midnight/70"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center text-gold font-semibold text-sm">
                  1
                </div>
                <div className="flex items-center gap-2 text-sm text-midnight/80">
                  <span>Appuyez sur</span>
                  <Share size={16} className="text-gold" />
                  <span>Partager</span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="shrink-0 w-9 h-9 rounded-full bg-gold/10 flex items-center justify-center text-gold font-semibold text-sm">
                  2
                </div>
                <div className="flex items-center gap-2 text-sm text-midnight/80">
                  <span>Sélectionnez</span>
                  <SquarePlus size={16} className="text-gold" />
                  <span>Sur l'écran d'accueil</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
