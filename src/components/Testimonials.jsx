import { Quote } from 'lucide-react'
import { TESTIMONIALS } from '../constants'

export default function Testimonials() {
  return (
    <section className="bg-linen py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-4">
            Témoignages
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-midnight">
            Des Souvenirs Précieux
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl border border-midnight/5 shadow-sm p-7 flex flex-col"
            >
              <Quote size={24} className="text-gold mb-4" strokeWidth={1.5} />
              <p className="font-serif text-base text-midnight leading-relaxed flex-1 mb-6">
                "{testimonial.quote}"
              </p>
              <div className="pt-4 border-t border-midnight/10">
                <p className="text-sm font-semibold text-midnight">
                  {testimonial.author}
                </p>
                <p className="text-xs text-midnight/50">{testimonial.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
