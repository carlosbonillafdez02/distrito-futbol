import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex min-h-[80vh] items-center justify-center px-6 bg-brand-navy">
      <div className="max-w-3xl text-center">
        {/* Badge de Black Friday */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-600/20 px-4 py-1.5 text-xs sm:text-sm font-black tracking-[0.2em] text-red-400 uppercase backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
          Black Friday • Ofertas Limitadas
        </div>

        {/* Titular Impactante */}
        <h1 className="mb-6 text-5xl font-black leading-tight text-white md:text-7xl">
          <span className="bg-linear-to-r from-red-500 to-red-400 bg-clip-text text-transparent">
            25% DTO
          </span>{" "}
          EN TODO EL CATÁLOGO
        </h1>

        {/* Copys explicativos */}
        <p className="mb-10 text-lg text-gray-300">
          Llévate tus camisetas de la temporada 2026/27, selecciones y ediciones
          retro con un <strong>25% de descuento directo</strong>.{" "}
          <span className="block mt-2 text-sm text-gray-400">
            (Chándales y conjuntos completos rebajados al 15% DTO)
          </span>
        </p>

        <div>
          <Link
            href="/#catalogo"
            className="inline-block w-full sm:w-auto rounded-full bg-red-600 px-10 py-5 text-base font-black tracking-wide text-white transition hover:scale-105 hover:bg-red-700 shadow-xl shadow-red-600/40 uppercase"
          >
            Aprovechar 25% Descuento
          </Link>
        </div>
      </div>
    </section>
  );
}
