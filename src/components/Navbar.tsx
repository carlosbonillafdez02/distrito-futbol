"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Percent } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50">
      {/* BANNER PROMOCIONAL BLACK FRIDAY */}
      <div className="bg-red-600 px-4 py-2 text-center text-xs font-black uppercase tracking-wider text-white">
        <span className="inline-flex items-center gap-1.5 flex-wrap justify-center">
          <Percent size={14} className="animate-pulse shrink-0" />
          <span>
            Black Friday • <strong>25% DTO EN TODO EL CATÁLOGO</strong>{" "}
            <span className="opacity-90 font-medium text-[11px] lowercase tracking-normal">
              (*excepto chándales al 15%)
            </span>{" "}
            | Envío GRATIS a partir de 5 productos
          </span>
        </span>
      </div>

      <nav className="border-b border-gray-100 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          {/* LOGO Y NOMBRE */}
          <Link
            href="/"
            className="flex items-center gap-3 transition-opacity hover:opacity-80"
          >
            <Image
              src="/img/logo/distrito-futbol-logo.png"
              alt="Logo Distrito Fútbol"
              width={40}
              height={40}
              className="h-8 w-8 object-contain sm:h-10 sm:w-10"
              priority
            />
            <span className="text-xl font-black tracking-widest text-brand-navy sm:text-2xl">
              Distrito Fútbol
            </span>
          </Link>

          {/* ENLACES Y CARRITO */}
          <div className="flex items-center gap-6 text-sm font-bold uppercase tracking-wide text-gray-700">
            <Link
              href="/"
              className="transition hover:text-brand-navy hidden sm:block"
            >
              Inicio
            </Link>
            <Link
              href="/#catalogo"
              className="transition hover:text-brand-navy hidden sm:block"
            >
              Catálogo
            </Link>

            <Link
              href="/cart"
              className="relative rounded-full bg-brand-navy/5 p-2.5 text-brand-navy transition hover:bg-brand-navy hover:text-white"
              aria-label="Ver carrito de compra"
            >
              <ShoppingCart className="h-5 w-5" />

              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[11px] font-black text-white shadow-md">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
