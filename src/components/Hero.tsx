import Link from 'next/link'

export default function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6">
      <div className="max-w-3xl text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/60">
          Nueva colección 2026
        </p>

        <h1 className="mb-6 text-5xl font-bold leading-tight md:text-7xl">
          Camisetas minimalistas con identidad.
        </h1>

        <p className="mb-10 text-lg text-white/70">
          Diseños limpios, materiales premium y estética streetwear.
        </p>

        <Link
          href="/#catalogo"
          className="rounded-full bg-black px-8 py-4 font-semibold text-white transition hover:scale-105"
        >
          Ver colección
        </Link>
      </div>
    </section>
  )
}