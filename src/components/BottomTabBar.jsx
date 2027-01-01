import { Home, KeyRound, UserCog } from 'lucide-react'

const TABS = [
  { id: 'vitrine', label: 'Vitrine', icon: Home },
  { id: 'guest', label: 'Voyageur', icon: KeyRound },
  { id: 'owner', label: 'Propriétaire', icon: UserCog },
]

export default function BottomTabBar({ activeView, onNavigate }) {
  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-linen/95 backdrop-blur-sm border-t border-[#E5DEC9] pb-[env(safe-area-inset-bottom)]"
      aria-label="Navigation principale"
    >
      <div className="grid grid-cols-3">
        {TABS.map((tab) => {
          const Icon = tab.icon
          const isActive = activeView === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className="flex flex-col items-center justify-center gap-1 py-2.5"
            >
              <Icon
                size={20}
                strokeWidth={isActive ? 2.25 : 1.75}
                className={isActive ? 'text-midnight' : 'text-midnight/40'}
              />
              <span
                className={`text-[11px] font-medium ${
                  isActive ? 'text-gold' : 'text-midnight/40'
                }`}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
