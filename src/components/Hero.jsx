export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(160deg, #F4EFE6 0%, #E7DCC8 35%, #BFD2CE 65%, #7FA8A3 100%)',
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(200,138,85,0.25), transparent 45%), radial-gradient(circle at 80% 70%, rgba(90,110,88,0.25), transparent 50%)',
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 md:pt-32 md:pb-32 text-center">
        <p className="uppercase tracking-[0.25em] text-xs md:text-sm text-olive font-semibold mb-6">
          Cap d'Agde · Conciergerie privée
        </p>
        <h1 className="font-serif text-4xl md:text-6xl leading-tight text-midnight max-w-3xl mx-auto">
          L'art de valoriser votre résidence au Cap d'Agde
        </h1>
        <p className="mt-6 text-base md:text-lg text-midnight/70 max-w-xl mx-auto">
          Gestion intégrale, sélection rigoureuse des voyageurs et conciergerie
          privée 7j/7.
        </p>
        <div className="mt-10">
          <a
            href="#simulateur"
            className="inline-block bg-gold hover:bg-gold/90 text-white font-semibold px-8 py-3.5 rounded-full shadow-md transition-colors"
          >
            Simuler mes revenus
          </a>
        </div>
      </div>
    </section>
  )
}
