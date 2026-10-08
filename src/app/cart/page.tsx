"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

// Importaciones para PayPal, Base de datos y Tipos
import PayPalButton from "@/components/PayPalButton";
import { PayPalOrderDetails } from "@/types/paypal";
import { guardarPedidoPayPal } from "@/actions/pedidos";

export default function CartPage() {
  const router = useRouter(); // Inicializar router
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
    totalItems,
  } = useCart();

  const [isProcessing, setIsProcessing] = useState(false);

  // Lógica de cálculo de envío
  const FREE_SHIPPING_THRESHOLD = 5;
  const SHIPPING_COST = 4.99;

  const isFreeShipping = totalItems >= FREE_SHIPPING_THRESHOLD;
  const currentShippingCost = isFreeShipping ? 0 : SHIPPING_COST;
  const finalTotal = totalPrice + currentShippingCost;
  const itemsNeededForFreeShipping = FREE_SHIPPING_THRESHOLD - totalItems;

  const handlePaymentSuccess = async (details: PayPalOrderDetails) => {
    setIsProcessing(true);

    // Pasamos el finalTotal para que la base de datos registre lo que realmente se cobró
    const res = await guardarPedidoPayPal(details, cart, finalTotal);

    setIsProcessing(false);

    if (res.success) {
      router.push("/success");
    } else {
      alert(
        "El pago se realizó, pero hubo un error al guardar el pedido. Contáctanos por favor.",
      );
    }
  };

  return (
    <main className="min-h-screen bg-[#f9fafb] text-[#111827]">
      <Navbar />

      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-black"></div>
            <p className="text-lg font-bold animate-pulse">
              Procesando tu pedido...
            </p>
          </div>
        </div>
      )}

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10 flex flex-col gap-3">
          <h1 className="text-4xl font-black tracking-tight">Tu carrito</h1>
          <p className="text-gray-500">
            {totalItems} producto{totalItems !== 1 ? "s" : ""} en el carrito
          </p>
        </div>

        {cart.length === 0 && (
          <div className="rounded-3xl border border-gray-200 bg-white p-10 text-center">
            <h2 className="text-2xl font-bold">Tu carrito está vacío</h2>
            <p className="mt-3 text-gray-500">
              Añade algunas equipaciones para continuar.
            </p>
            <Link
              href="/#catalogo"
              className="mt-6 inline-flex rounded-2xl bg-black px-6 py-4 font-semibold text-white transition hover:opacity-90"
            >
              Ir al catálogo
            </Link>
          </div>
        )}

        {cart.length > 0 && (
          <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
            <div className="space-y-5">
              {cart.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-5 rounded-3xl border border-gray-200 bg-white p-5 sm:flex-row"
                >
                  <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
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

                  <div className="flex flex-1 flex-col">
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

                    {/* AQUÍ ESTÁN LOS ATRIBUTOS ACTUALIZADOS */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-600">
                        Talla: {item.size}
                      </span>

                      {/* NUEVO: age_group en lugar de gender */}
                      {item.age_group && (
                        <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-600">
                          Corte: {item.age_group}
                        </span>
                      )}

                      {/* NUEVO: Mostrar si es kit completo o solo camiseta */}
                      {item.is_full_kit !== undefined && (
                        <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-600">
                          Tipo:{" "}
                          {item.is_full_kit
                            ? "Conjunto completo"
                            : "Solo camiseta"}
                        </span>
                      )}

                      {item.version && (
                        <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-600">
                          Versión: {item.version}
                        </span>
                      )}

                      {/* NUEVO: left_patch */}
                      {item.left_patch &&
                        item.left_patch !== "Sin parches" &&
                        item.left_patch !== "Sin parche" && (
                          <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-600">
                            Parche Izq: {item.left_patch}
                          </span>
                        )}

                      {/* NUEVO: right_patch */}
                      {item.right_patch &&
                        item.right_patch !== "Sin parches" &&
                        item.right_patch !== "Sin parche" && (
                          <span className="rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-sm text-gray-600">
                            Parche Der: {item.right_patch}
                          </span>
                        )}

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
                          {Number(item.price).toFixed(2)}€ unidad
                        </p>
                        <p className="text-2xl font-black">
                          {(item.price * item.quantity).toFixed(2)}€
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-3xl border border-gray-200 bg-white p-6">
              <h2 className="text-2xl font-black">Resumen</h2>

              {/* Mensaje sutil para incentivar el envío gratis */}
              {!isFreeShipping && (
                <div className="mt-6 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm text-gray-600">
                  <p>
                    💡 ¡Estás a <strong>{itemsNeededForFreeShipping}</strong>{" "}
                    equipacion{itemsNeededForFreeShipping !== 1 ? "es" : ""} del{" "}
                    <strong>envío gratis</strong>!
                  </p>
                </div>
              )}

              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-gray-500">Productos</p>
                  <p className="font-semibold">{totalItems}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-gray-500">Envío</p>
                  <p className="font-semibold">
                    {isFreeShipping
                      ? "Gratis"
                      : `${currentShippingCost.toFixed(2)}€`}
                  </p>
                </div>
                <div className="h-px bg-gray-200" />
                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold">Total</p>
                  <p className="text-3xl font-black">
                    {finalTotal.toFixed(2)}€
                  </p>
                </div>
              </div>

              <div className="mt-8 relative z-0">
                <PayPalButton
                  amount={finalTotal}
                  onSuccess={handlePaymentSuccess}
                  onError={() =>
                    alert("Hubo un problema al procesar el pago con PayPal.")
                  }
                />
              </div>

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
