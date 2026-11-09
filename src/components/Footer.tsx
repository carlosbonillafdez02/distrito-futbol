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
import { CONTACT_EMAIL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-gray-200 bg-white">
      {/* ========================= */}
      {/* TRUST BAR */}
      {/* ========================= */}
      <div className="border-b border-gray-100 bg-gray-50/50">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-6 py-8 md:grid-cols-3">
          <div className="flex items-center gap-3 text-gray-700">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-brand-navy">
                Envío Estándar
              </p>
              <p className="text-xs text-gray-500">
                Entrega en 3 semanas aprox. (Gratis desde 5 ud.)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-brand-navy">
                Pago 100% Seguro
              </p>
              <p className="text-xs text-gray-500">
                Transacciones cifradas con PayPal
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy/5 text-brand-navy">
              <RefreshCcw className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-brand-navy">
                Garantía de Calidad
              </p>
              <p className="text-xs text-gray-500">
                Sustitución en caso de productos defectuosos
              </p>
            </div>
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
            Tu tienda especializada en camisetas de fútbol, chándales y ropa
            deportiva oficial de clubes y selecciones. Máxima calidad y
            personalización para verdaderos aficionados.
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

        {/* CONTACTO & REDES */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-brand-navy">
            Contacto
          </h3>

          <div className="mt-5 space-y-4 text-sm text-gray-500">
            {/* EMAIL */}
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_EMAIL}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 transition hover:text-brand-navy"
            >
              <Mail className="h-4 w-4" />
              <span>{CONTACT_EMAIL}</span>
            </a>

            {/* INSTAGRAM */}
            {INSTAGRAM_URL && (
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-brand-navy"
              >
                <Camera className="h-4 w-4" />
                <span>Instagram</span>
              </a>
            )}

            {/* TIKTOK */}
            {TIKTOK_URL && (
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-brand-navy"
              >
                <Music2 className="h-4 w-4" />
                <span>TikTok</span>
              </a>
            )}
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
              Términos y Condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
