import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  Truck,
  ShieldCheck,
  RefreshCcw,
  Camera,
  Music2,
} from "lucide-react";
import { EMAIL_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-200 bg-white">
      {/* ========================= */}
      {/* TRUST BAR */}
      {/* ========================= */}
      <div className="border-b border-gray-100">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-10 md:grid-cols-3">
          <div className="flex items-center gap-3 text-gray-700">
            <Truck className="h-5 w-5 text-brand-navy" />
            <span className="text-sm font-medium">
              Envío estándar en 3 semanas
            </span>{" "}
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <ShieldCheck className="h-5 w-5 text-brand-navy" />
            <span className="text-sm font-medium">Pago seguro</span>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <RefreshCcw className="h-5 w-5 text-brand-navy" />
            <span className="text-sm font-medium">Devoluciones fáciles</span>
          </div>
        </div>
      </div>

      {/* ========================= */}
      {/* MAIN FOOTER */}
      {/* ========================= */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-3">
        {/* BRAND */}
        <div className="flex flex-col">
          <Link
            href="/"
            className="flex w-fit items-center gap-3 transition-opacity hover:opacity-80"
          >
            <Image
              src="/img/logo/distrito-futbol-logo.png"
              alt="Logo Distrito Fútbol"
              width={48}
              height={48}
              className="h-10 w-10 object-contain sm:h-12 sm:w-12"
            />
            <h2 className="text-2xl font-black tracking-tight text-brand-navy">
              Distrito Fútbol
            </h2>
          </Link>

          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            Tu tienda de confianza para equipaciones y camisetas de fútbol.
            Viste los colores de tu equipo con la mejor calidad y al mejor
            precio.
          </p>
        </div>

        {/* LINKS */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy">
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
                  className="transition hover:translate-x-1 hover:text-brand-navy"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy">
            Contacto
          </h3>

          <div className="mt-5 space-y-4 text-sm text-gray-500">
            {/* EMAIL */}
            <a
              href={EMAIL_URL}
              className="flex items-center gap-3 transition hover:text-brand-navy"
            >
              <Mail className="h-4 w-4" />
              Email
            </a>

            {/* INSTAGRAM */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition hover:text-brand-navy"
            >
              <Camera className="h-4 w-4" />
              Instagram
            </a>

            {/* TIKTOK */}
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition hover:text-brand-navy"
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
            © {new Date().getFullYear()} Distrito Fútbol. Todos los derechos
            reservados.
          </p>

          <div className="flex gap-6">
            <Link className="transition hover:text-brand-navy" href="/privacy">
              Privacidad
            </Link>

            <Link className="transition hover:text-brand-navy" href="/terms">
              Términos
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
