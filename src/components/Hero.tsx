import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6 bg-zinc-950">
      <div className="max-w-3xl text-center">
        <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/60">
          Nueva temporada 2026/27
        </p>

        <h1 className="mb-6 text-5xl font-bold leading-tight text-white md:text-7xl">
          Viste los colores de tu pasión.
        </h1>

        <p className="mb-10 text-lg text-white/70">
          Las mejores equipaciones, ediciones retro y lanzamientos exclusivos.
          Calidad premium para verdaderos fans.
        </p>

        <Link
          href="/#catalogo"
          className="inline-block rounded-full bg-white px-8 py-4 font-semibold text-black transition hover:scale-105"
        >
          Ver catálogo
        </Link>
      </div>
    </section>
  );
}
