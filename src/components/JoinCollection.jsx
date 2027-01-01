import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { ONBOARDING_STEPS, FAQ_ITEMS } from '../constants'

function FaqAccordion({ item }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="bg-white rounded-2xl border border-midnight/5 shadow-sm overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
      >
        <span className="font-serif text-base text-midnight">
          {item.question}
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-midnight/40 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="px-6 pb-5 text-sm text-midnight/70 leading-relaxed">
          {item.answer}
        </div>
      )}
    </div>
  )
}

export default function JoinCollection() {
  return (
    <section id="rejoindre" className="bg-linen py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            Rejoindre la Collection
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            Confiez-nous votre résidence
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 mb-20">
          {ONBOARDING_STEPS.map((step, index) => (
            <div key={step.id} className="text-center px-2">
              <div className="w-11 h-11 mx-auto mb-4 rounded-full bg-midnight text-gold font-serif text-lg flex items-center justify-center">
                {index + 1}
              </div>
              <h3 className="font-serif text-lg text-midnight mb-2 min-h-[3.5rem] flex items-start justify-center">
                {step.title}
              </h3>
              <p className="text-sm text-midnight/65 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div id="faq" className="max-w-3xl mx-auto scroll-mt-20">
          <h3 className="font-serif text-2xl text-midnight text-center mb-8">
            Questions fréquentes
          </h3>
          <div className="space-y-3">
            {FAQ_ITEMS.map((item) => (
              <FaqAccordion key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
