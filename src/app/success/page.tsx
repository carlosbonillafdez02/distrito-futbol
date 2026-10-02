"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import { Camera, Mail, Music2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useEffect, useRef } from "react";

export default function SuccessPage() {
  const { clearCart } = useCart();
  const hasClearedCart = useRef(false);

  // Vaciamos el carrito al cargar la página de éxito
  useEffect(() => {
    // Usamos una ref para asegurarnos de que se vacía solo una vez
    if (!hasClearedCart.current) {
      clearCart();
      hasClearedCart.current = true;
    }
  }, [clearCart]);

  return (
    <main className="min-h-screen bg-[#f9fafb] text-gray-900">
      <Navbar />

      <section className="mx-auto flex max-w-3xl flex-col items-center px-6 py-24 text-center">
        {/* ICONO SUCCESS */}
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
          <svg
            className="h-10 w-10 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        {/* TITULO */}
        <h1 className="text-4xl font-black tracking-tight">
          ¡Pago realizado con éxito!
        </h1>

        <p className="mt-4 text-lg text-gray-600">
          Tu pedido ha sido procesado correctamente. Recibirás un email con
          todos los detalles en breve.
        </p>

        {/* BOTÓN HOME */}
        <Link
          href="/"
          className="mt-10 rounded-2xl bg-black px-8 py-4 font-bold text-white transition hover:opacity-90"
        >
          Volver al inicio
        </Link>

        {/* CONTACTO */}
        <div className="mt-16 w-full rounded-3xl border border-gray-200 bg-white p-8">
          <h2 className="text-xl font-bold">¿Tienes alguna duda?</h2>

          <p className="mt-2 text-gray-500">
            Puedes contactarnos en cualquiera de nuestras redes o por email.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
            {/* EMAIL */}
            <a
              href="mailto:tuemail@gmail.com"
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-gray-700 transition hover:border-black"
            >
              <Mail size={18} />
              Gmail
            </a>

            {/* INSTAGRAM */}
            <a
              href="https://instagram.com/tuusuario"
              target="_blank"
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-gray-700 transition hover:border-black"
            >
              <Camera size={18} />
              Instagram
            </a>

            {/* TIKTOK */}
            <a
              href="https://tiktok.com/@tuusuario"
              target="_blank"
              className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-gray-700 transition hover:border-black"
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
