"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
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
            priority // Muy importante para imágenes en el header (carga prioritaria)
          />
          <span className="text-xl font-black tracking-widest text-brand-navy sm:text-2xl">
            Distrito Fútbol
          </span>
        </Link>

        {/* ENLACES Y CARRITO */}
        <div className="flex items-center gap-6 text-sm font-semibold uppercase tracking-wide text-gray-700">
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
            className="relative p-2 text-brand-navy transition hover:opacity-70"
          >
            <ShoppingCart className="h-6 w-6" />

            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-[11px] font-bold text-brand-navy shadow-sm">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
