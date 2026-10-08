import Link from "next/link";
import {
  Mail,
  Truck,
  ShieldCheck,
  RefreshCcw,
  Camera,
  Music2,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-200 bg-white">
      {/* ========================= */}
      {/* TRUST BAR */}
      {/* ========================= */}
      <div className="border-b border-gray-100">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-10 md:grid-cols-3">
          <div className="flex items-center gap-3 text-gray-700">
            <Truck className="h-5 w-5 text-black" />
            <span className="text-sm font-medium">
              Envío estándar en 2 semanas
            </span>{" "}
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <ShieldCheck className="h-5 w-5 text-black" />
            <span className="text-sm font-medium">Pago seguro</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <RefreshCcw className="h-5 w-5 text-black" />
            <span className="text-sm font-medium">Devoluciones fáciles</span>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* MAIN FOOTER */}
      {/* ========================= */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-3">
        {/* BRAND */}
        <div>
          <h2 className="text-2xl font-black tracking-tight">Distrito Fútbol</h2>

          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            Tu tienda de confianza para equipaciones y camisetas de fútbol.
            Viste los colores de tu equipo con la mejor calidad y al mejor
            precio.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
            Navegación
          </h3>

          <ul className="mt-5 space-y-3 text-sm text-gray-500">
            {[
              { href: "/", label: "Inicio" },
              { href: "/#catalogo", label: "Catálogo" },
              { href: "/cart", label: "Carrito" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition hover:translate-x-1 hover:text-black"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
            Contacto
          </h3>

          <div className="mt-5 space-y-4 text-sm text-gray-500">
            {/* EMAIL */}
            <a
              href="mailto:info@Distrito Fútbol.com"
              className="flex items-center gap-3 transition hover:text-black"
            >
              <Mail className="h-4 w-4" />
              info@Distrito Fútbol.com
            </a>

            {/* INSTAGRAM */}
            <a
              href="https://instagram.com/Distrito Fútbol"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition hover:text-black"
            >
              <Camera className="h-4 w-4" />
              Instagram
            </a>

            {/* TIKTOK */}
            <a
              href="https://tiktok.com/@Distrito Fútbol"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition hover:text-black"
            >
              <Music2 className="h-4 w-4" />
              TikTok
            </a>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* BOTTOM BAR */}
      {/* ========================= */}
      <div className="border-t border-gray-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-gray-400 md:flex-row">
          <p>
            © {new Date().getFullYear()} Distrito Fútbol. Todos los derechos reservados.
          </p>

          <div className="flex gap-6">
            <Link className="transition hover:text-black" href="/privacy">
              Privacidad
            </Link>

            <Link className="transition hover:text-black" href="/terms">
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
