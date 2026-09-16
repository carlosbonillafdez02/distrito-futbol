"use client";

import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
    totalItems,
  } = useCart();

  const handleCheckout = () => {
    // Aquí meteremos tu lógica de WhatsApp más adelante
    console.log("Carrito listo para WhatsApp:", cart);
    alert("Próximo paso: ¡Checkout por WhatsApp!");
  };

  return (
    <main className="min-h-screen bg-[#f9fafb] text-[#111827]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-12">
        {/* HEADER */}
        <div className="mb-10 flex flex-col gap-3">
          <h1 className="text-4xl font-black tracking-tight">Tu carrito</h1>
          <p className="text-gray-500">
            {totalItems} producto{totalItems !== 1 ? "s" : ""} en el carrito
          </p>
        </div>

        {/* EMPTY */}
        {cart.length === 0 && (
          <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center">
            <h2 className="text-2xl font-bold">Tu carrito está vacío</h2>
            <p className="mt-3 text-gray-500">
              Añade algunos productos para continuar.
            </p>
            <Link
              href="/#catalogo"
              className="mt-6 inline-flex rounded-2xl bg-black px-6 py-4 font-semibold text-white transition hover:opacity-90"
            >
              Ir al catálogo
            </Link>
          </div>
        )}

        {/* CONTENT */}
        {cart.length > 0 && (
          <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
            {/* ITEMS */}
            <div className="space-y-5">
              {cart.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-5 rounded-3xl border border-gray-200 bg-white p-5 sm:flex-row"
                >
                  {/* IMAGE */}
                  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
                    {/* MODIFICACIÓN AQUÍ: Comprobamos si existe el array de imágenes y mostramos la primera */}
                    {item.product.images && item.product.images.length > 0 ? (
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        width={180}
                        height={180}
                        className="aspect-square object-cover"
                      />
                    ) : (
                      <div className="flex h-45 w-45 items-center justify-center text-sm text-gray-400">
                        Sin imagen
                      </div>
                    )}
                  </div>

                  {/* INFO */}
                  <div className="flex flex-1 flex-col">
                    {/* TITLE */}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h2 className="text-xl font-bold">
                          {item.product.name}
                        </h2>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm font-semibold text-red-500 transition hover:opacity-70"
                      >
                        Eliminar
                      </button>
                    </div>

                    {/* OPTIONS MVP */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-600">
                        Talla: {item.size}
                      </span>

                      {item.custom_name && (
                        <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-600">
                          Nombre: {item.custom_name}
                        </span>
                      )}

                      {item.custom_number && (
                        <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-600">
                          Dorsal: {item.custom_number}
                        </span>
                      )}
                    </div>

                    {/* FOOTER (Quantity & Price) */}
                    <div className="mt-auto flex flex-col gap-5 pt-6 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-lg font-bold transition hover:border-gray-400"
                        >
                          -
                        </button>
                        <p className="min-w-5 text-center font-bold">
                          {item.quantity}
                        </p>
                        <button
                          onClick={() => increaseQuantity(item.id)}
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-white text-lg font-bold transition hover:border-gray-400"
                        >
                          +
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="text-sm text-gray-500">
                          {Number(item.product.price).toFixed(2)}€ unidad
                        </p>
                        <p className="text-2xl font-black">
                          {(item.product.price * item.quantity).toFixed(2)}€
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* SUMMARY */}
            <aside className="h-fit rounded-3xl border border-gray-200 bg-white p-6">
              <h2 className="text-2xl font-black">Resumen</h2>
              <div className="mt-8 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-gray-500">Productos</p>
                  <p className="font-semibold">{totalItems}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-gray-500">Envío</p>
                  <p className="font-semibold">Gratis</p>
                </div>
                <div className="h-px bg-gray-200" />
                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold">Total</p>
                  <p className="text-3xl font-black">
                    {totalPrice.toFixed(2)}€
                  </p>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="mt-8 w-full rounded-2xl bg-black py-4 font-bold text-white transition hover:opacity-90"
              >
                Comprar por WhatsApp
              </button>

              <Link
                href="/#catalogo"
                className="mt-4 block text-center text-sm font-semibold text-gray-500 transition hover:text-black"
              >
                Seguir comprando
              </Link>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
