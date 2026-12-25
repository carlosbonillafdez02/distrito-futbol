"use client";

export default function Hero() {
  const scrollToCatalog = () => {
    document
      .getElementById("catalogo")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-brand-navy px-6 py-10">
      <div className="max-w-3xl text-center">
        <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-brand-gold">
          Nueva temporada 2026/27
        </p>

        <h1 className="mb-6 text-4xl font-black leading-tight text-white sm:text-5xl md:text-7xl">
          Viste los colores de tu pasión.
        </h1>

        <p className="mb-10 text-base text-gray-300 sm:text-lg">
          Las mejores equipaciones, ediciones retro y lanzamientos exclusivos.
          Calidad premium para verdaderos fans.
        </p>

        <button
          type="button"
          onClick={scrollToCatalog}
          className="inline-block cursor-pointer rounded-full bg-brand-gold px-8 py-4 font-bold text-brand-navy transition hover:scale-105 hover:bg-white"
        >
          Ver catálogo
        </button>
      </div>
    </section>
  );
}
