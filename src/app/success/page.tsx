"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Camera, Mail, Music2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useEffect, useRef } from "react";
import { EMAIL_URL, INSTAGRAM_URL, TIKTOK_URL } from "@/lib/constants";

export default function SuccessPage() {
  const { clearCart } = useCart();
  const hasClearedCart = useRef(false);

  useEffect(() => {
    if (!hasClearedCart.current) {
      clearCart();
      hasClearedCart.current = true;
    }
  }, [clearCart]);

  return (
    <main className="min-h-screen bg-gray-50 text-brand-navy">
      <Navbar />

      <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
        {/* ICONO SUCCESS */}
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
          <svg
            className="h-10 w-10 text-emerald-600"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* TÍTULO */}
        <h1 className="text-4xl font-black tracking-tight text-brand-navy sm:text-5xl">
          ¡Pago realizado con éxito!
        </h1>

        <p className="mt-4 text-lg font-medium text-gray-500">
          Tu pedido ha sido procesado correctamente. Recibirás un email con
          todos los detalles en breve.
        </p>

        {/* BOTÓN HOME */}
        <Link
          href="/"
          className="mt-10 rounded-2xl bg-brand-navy px-8 py-4 font-bold text-white transition-all hover:bg-brand-navy-light hover:shadow-lg active:scale-95"
        >
          Volver al inicio
        </Link>

        {/* CONTACTO */}
        <div className="mt-16 w-full rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-brand-navy">
            ¿Tienes alguna duda?
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Puedes contactarnos en cualquiera de nuestras redes o por email.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            {/* EMAIL */}
            <a
              href={EMAIL_URL}
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold-dark"
            >
              <Mail size={18} />
              Email
            </a>

            {/* INSTAGRAM */}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold-dark"
            >
              <Camera size={18} />
              Instagram
            </a>

            {/* TIKTOK */}
            <a
              href={TIKTOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-brand-navy transition hover:border-brand-gold hover:text-brand-gold-dark"
            >
              <Music2 size={18} />
              TikTok
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
