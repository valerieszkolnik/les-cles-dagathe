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
import GuestSpace from './components/guest/GuestSpace'
import OwnerSpace from './components/owner/OwnerSpace'

export default function App() {
  const [view, setView] = useState('vitrine')

  if (view === 'guest') {
    return <GuestSpace onBack={() => setView('vitrine')} />
  }

  if (view === 'owner') {
    return <OwnerSpace onBack={() => setView('vitrine')} />
  }

  return (
    <div className="min-h-screen bg-linen">
      <Header
        onGuestAccess={() => setView('guest')}
        onOwnerAccess={() => setView('owner')}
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
      <Footer />
    </div>
  )
}
