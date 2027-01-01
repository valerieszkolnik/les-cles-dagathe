import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import PropertyCollection from './components/PropertyCollection'
import RevenueSimulator from './components/RevenueSimulator'
import Manifesto from './components/Manifesto'
import LifestyleConcierge from './components/LifestyleConcierge'
import BestSellers from './components/BestSellers'
import Testimonials from './components/Testimonials'
import TrustSection from './components/TrustSection'
import ConciergeTiers from './components/ConciergeTiers'
import JoinCollection from './components/JoinCollection'
import Footer from './components/Footer'
import BottomTabBar from './components/BottomTabBar'
import QuickCallbackWidget from './components/QuickCallbackWidget'
import GuestSpace from './components/guest/GuestSpace'
import OwnerSpace from './components/owner/OwnerSpace'
import AdminSpace from './components/admin/AdminSpace'
import NeighborhoodPage from './components/NeighborhoodPage'
import { NEIGHBORHOOD_PAGES, GUEST_STAY } from './constants'
import { useLanguage } from './i18n/LanguageContext'

function ConversionBanner() {
  const { t } = useLanguage()

  return (
    <section className="bg-midnight border-y-2 border-gold py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <p className="font-serif text-xl md:text-2xl text-white">
          {t('conversionBanner.title')}
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
          <a
            href="#simulateur"
            className="bg-gold hover:bg-gold/90 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors whitespace-nowrap"
          >
            {t('nav.ctaEstimate')}
          </a>
          <a
            href={`tel:${GUEST_STAY.conciergePhone}`}
            className="text-sm font-semibold text-gold hover:text-white transition-colors underline underline-offset-4 whitespace-nowrap"
          >
            {t('conversionBanner.callLabel')}
          </a>
        </div>
      </div>
    </section>
  )
}

function getUrlParam(name) {
  if (typeof window === 'undefined') return null
  return new URLSearchParams(window.location.search).get(name)
}

function getInitialView() {
  if (getUrlParam('sejour')) return 'guest'
  if (getUrlParam('quartier')) return 'neighborhood'
  return 'vitrine'
}

export default function App() {
  const [view, setView] = useState(getInitialView)
  const [neighborhoodSlug, setNeighborhoodSlug] = useState(() => getUrlParam('quartier'))

  const handleNavigate = (nextView) => {
    setView(nextView)
    window.scrollTo(0, 0)
    if (nextView !== 'neighborhood' && typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.search = ''
      window.history.replaceState(null, '', url)
    }
  }

  const handleOpenNeighborhood = (slug) => {
    setNeighborhoodSlug(slug)
    setView('neighborhood')
    window.scrollTo(0, 0)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      url.search = `?quartier=${slug}`
      window.history.pushState(null, '', url)
    }
  }

  if (view === 'guest') {
    return (
      <div className="pb-20 md:pb-0">
        <GuestSpace onBack={() => handleNavigate('vitrine')} />
        <BottomTabBar activeView={view} onNavigate={handleNavigate} />
      </div>
    )
  }

  if (view === 'owner') {
    return (
      <div className="pb-20 md:pb-0">
        <OwnerSpace onBack={() => handleNavigate('vitrine')} />
        <BottomTabBar activeView={view} onNavigate={handleNavigate} />
      </div>
    )
  }

  if (view === 'admin') {
    return <AdminSpace onBack={() => handleNavigate('vitrine')} />
  }

  if (view === 'neighborhood') {
    const page =
      NEIGHBORHOOD_PAGES.find((p) => p.slug === neighborhoodSlug) ||
      NEIGHBORHOOD_PAGES[0]

    return (
      <div className="min-h-screen bg-linen pb-20 md:pb-0">
        <Header
          onGuestAccess={() => handleNavigate('guest')}
          onOwnerAccess={() => handleNavigate('owner')}
        />
        <NeighborhoodPage page={page} onBack={() => handleNavigate('vitrine')} />
        <Footer
          onAdminAccess={() => handleNavigate('admin')}
          onNeighborhoodAccess={handleOpenNeighborhood}
        />
        <BottomTabBar activeView="vitrine" onNavigate={handleNavigate} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-linen pb-20 md:pb-0">
      <Header
        onGuestAccess={() => handleNavigate('guest')}
        onOwnerAccess={() => handleNavigate('owner')}
      />
      <Hero />
      <PropertyCollection />
      <RevenueSimulator />
      <Manifesto />
      <LifestyleConcierge />
      <BestSellers />
      <Testimonials />
      <TrustSection />
      <ConciergeTiers />
      <JoinCollection />
      <ConversionBanner />
      <Footer
        onAdminAccess={() => handleNavigate('admin')}
        onNeighborhoodAccess={handleOpenNeighborhood}
      />
      <BottomTabBar activeView={view} onNavigate={handleNavigate} />
      <QuickCallbackWidget />
    </div>
  )
}
