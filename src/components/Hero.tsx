import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6 bg-brand-navy">
      <div className="max-w-3xl text-center">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-brand-gold">
          Nueva temporada 2026/27
        </p>

        <h1 className="mb-6 text-5xl font-black leading-tight text-white md:text-7xl">
          Viste los colores de tu pasión.
        </h1>

        <p className="mb-10 text-lg text-gray-300">
          Las mejores equipaciones, ediciones retro y lanzamientos exclusivos.
          Calidad premium para verdaderos fans.
        </p>

        <Link
          href="/#catalogo"
          className="inline-block rounded-full bg-brand-gold px-8 py-4 font-bold text-brand-navy transition hover:scale-105 hover:bg-white"
        >
          Ver catálogo
        </Link>
      </div>
    </section>
  );
}
