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
import GuestSpace from './components/guest/GuestSpace'
import OwnerSpace from './components/owner/OwnerSpace'
import AdminSpace from './components/admin/AdminSpace'

function getInitialView() {
  if (typeof window === 'undefined') return 'vitrine'
  const hasStayLink = new URLSearchParams(window.location.search).has('sejour')
  return hasStayLink ? 'guest' : 'vitrine'
}

export default function App() {
  const [view, setView] = useState(getInitialView)

  const handleNavigate = (nextView) => {
    setView(nextView)
    window.scrollTo(0, 0)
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
      <Footer onAdminAccess={() => handleNavigate('admin')} />
      <BottomTabBar activeView={view} onNavigate={handleNavigate} />
    </div>
  )
}
