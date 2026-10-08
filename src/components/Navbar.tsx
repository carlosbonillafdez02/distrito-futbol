"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link
          href="/"
          className="text-2xl font-black tracking-widest text-brand-navy"
        >
          Distrito Fútbol
        </Link>

        <div className="flex items-center gap-6 text-sm font-semibold uppercase tracking-wide text-gray-700">
          <Link href="/" className="transition hover:text-brand-navy">
            Inicio
          </Link>
          <Link href="/#catalogo" className="transition hover:text-brand-navy">
            Catálogo
          </Link>

          <Link
            href="/cart"
            className="relative p-2 text-brand-navy transition hover:opacity-70"
          >
            <ShoppingCart className="h-6 w-6" />

            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand-gold text-[11px] font-bold text-brand-navy shadow-sm">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
