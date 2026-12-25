"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

// Pago y precios
import PayPalButton from "@/components/PayPalButton";
import { confirmarPagoPayPal, iniciarPagoPayPal } from "@/actions/pedidos";
import { calcularEnvio, FREE_SHIPPING_THRESHOLD } from "@/lib/precios";
import { LineaPedido } from "@/types/cart";

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    totalPrice,
    totalItems,
  } = useCart();

  const [isProcessing, setIsProcessing] = useState(false);
  // Estado para guardar la nota del cliente
  const [note, setNote] = useState("");

  const [paymentError, setPaymentError] = useState<string | null>(null);

  const currentShippingCost = calcularEnvio(totalItems);
  const isFreeShipping = currentShippingCost === 0;
  const finalTotal = totalPrice + currentShippingCost;
  const itemsNeededForFreeShipping = FREE_SHIPPING_THRESHOLD - totalItems;

  const getLineas = (): LineaPedido[] =>
    cart.map((item) => ({
      product_id: item.product.id,
      quantity: item.quantity,
      size: item.size,
      is_full_kit: item.is_full_kit,
      left_patch: item.left_patch,
      right_patch: item.right_patch,
      custom_name: item.custom_name,
      custom_number: item.custom_number,
    }));

  const handleCreateOrder = async () => {
    setPaymentError(null);
    const res = await iniciarPagoPayPal(getLineas(), finalTotal.toFixed(2));
    if (!res.success) {
      setPaymentError(res.error);
      throw new Error(res.error);
    }
    return res.orderId;
  };

  const handleApprove = async (orderId: string) => {
    setIsProcessing(true);
    try {
      const res = await confirmarPagoPayPal(orderId, getLineas(), note);
      if (res.success) {
        router.push("/success");
      } else {
        setPaymentError(res.error);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 text-brand-navy">
      <Navbar />

      {/* Spinner de procesamiento */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/60 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4 rounded-3xl bg-white p-8 shadow-2xl">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-gold/30 border-t-brand-navy"></div>
            <p className="animate-pulse text-lg font-bold text-brand-navy">
              Procesando tu pedido...
            </p>
          </div>
        </div>
      )}

      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="mb-10 flex flex-col gap-2">
          <h1 className="text-4xl font-black tracking-tight text-brand-navy">
            Tu carrito
          </h1>
          <p className="font-medium text-gray-500">
            {totalItems} producto{totalItems !== 1 ? "s" : ""} en la cesta
          </p>
        </div>

        {cart.length === 0 && (
          <div className="rounded-3xl border border-gray-200 bg-white p-12 text-center shadow-sm">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-navy/5 text-2xl">
              🛒
            </div>
            <h2 className="text-2xl font-bold text-brand-navy">
              Tu carrito está vacío
            </h2>
            <p className="mt-2 text-gray-500">
              Añade algunas equipaciones de tu equipo favorito para continuar.
            </p>
            <Link
              href="/#catalogo"
              className="mt-6 inline-flex rounded-2xl bg-brand-navy px-8 py-4 font-bold text-white transition-all hover:bg-brand-navy-light hover:shadow-lg active:scale-95"
            >
              Ir al catálogo
            </Link>
          </div>
        )}

        {cart.length > 0 && (
          <div className="grid gap-10 lg:grid-cols-[1fr_420px]">
            {/* Lista de productos */}
            <div className="space-y-4">
              {cart.map((item) => {
                const discount = item.product.discount || 0;
                const hasDiscount = discount > 0;

                return (
                  <article
                    key={item.id}
                    className="flex flex-col gap-5 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-gray-300 sm:flex-row"
                  >
                    <div className="relative shrink-0 overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
                      {/* Badge de descuento en miniatura */}
                      {hasDiscount && (
                        <div className="absolute top-2 left-2 z-10 rounded-full bg-red-600 px-2 py-0.5 text-[10px] font-black text-white shadow">
                          -{discount}%
                        </div>
                      )}
                      {item.product.images && item.product.images.length > 0 ? (
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          width={160}
                          height={160}
                          className="aspect-square object-cover"
                        />
                      ) : (
                        <div className="flex h-40 w-40 items-center justify-center text-sm text-gray-400">
                          Sin imagen
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col">
                      <div className="flex items-start justify-between gap-4">
                        <h2 className="text-xl font-bold leading-snug text-brand-navy">
                          {item.product.name}
                        </h2>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-sm font-semibold text-red-500 transition hover:text-red-700"
                        >
                          Eliminar
                        </button>
                      </div>

                      {/* Atributos / Especificaciones de la prenda */}
                      <div className="mt-3 flex flex-wrap gap-2">
                        <span className="rounded-full border border-brand-navy/10 bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy">
                          Talla: {item.size}
                        </span>

                        {/* Sección / Audience */}
                        {item.product.audience && (
                          <span className="rounded-full border border-brand-navy/10 bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy">
                            Sección: {item.product.audience}
                          </span>
                        )}

                        {/* Tipo de prenda / Kit */}
                        {item.product.product_type &&
                        (item.product.product_type as string) !==
                          "Camisetas" ? (
                          <span className="rounded-full border border-brand-navy/10 bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy">
                            Tipo: {item.product.product_type}
                          </span>
                        ) : (
                          item.product.can_be_full_kit && (
                            <span className="rounded-full border border-brand-navy/10 bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy">
                              Tipo:{" "}
                              {item.is_full_kit
                                ? "Conjunto completo"
                                : "Solo camiseta"}
                            </span>
                          )
                        )}

                        {/* Versión (solo si aplica o está definida) */}
                        {(item.product.version || item.version) && (
                          <span className="rounded-full border border-brand-navy/10 bg-brand-navy/5 px-3 py-1 text-xs font-semibold text-brand-navy">
                            Versión: {item.product.version || item.version}
                          </span>
                        )}

                        {item.left_patch &&
                          item.left_patch !== "Sin parches" &&
                          item.left_patch !== "Sin parche" && (
                            <span className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-xs font-semibold text-brand-navy">
                              Parche Izq: {item.left_patch}
                            </span>
                          )}

                        {item.right_patch &&
                          item.right_patch !== "Sin parches" &&
                          item.right_patch !== "Sin parche" && (
                            <span className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-xs font-semibold text-brand-navy">
                              Parche Der: {item.right_patch}
                            </span>
                          )}

                        {item.custom_name && (
                          <span className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-xs font-semibold text-brand-navy">
                            Nombre: {item.custom_name}
                          </span>
                        )}

                        {item.custom_number && (
                          <span className="rounded-full border border-brand-gold/30 bg-brand-gold/10 px-3 py-1 text-xs font-semibold text-brand-navy">
                            Dorsal: {item.custom_number}
                          </span>
                        )}
                      </div>

                      <div className="mt-auto flex flex-col gap-4 pt-6 sm:flex-row sm:items-center sm:justify-between">
                        {/* Controles de cantidad */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white font-bold text-brand-navy transition hover:border-brand-navy hover:bg-gray-50"
                          >
                            -
                          </button>
                          <p className="min-w-6 text-center font-bold text-brand-navy">
                            {item.quantity}
                          </p>
                          <button
                            onClick={() => increaseQuantity(item.id)}
                            className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-white font-bold text-brand-navy transition hover:border-brand-navy hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>

                        {/* Precio */}
                        <div className="text-right">
                          <p className="text-xs text-gray-400">
                            {Number(item.price).toFixed(2).replace(".", ",")}€ /
                            ud.
                          </p>
                          <p className="text-2xl font-black text-brand-navy">
                            {(item.price * item.quantity)
                              .toFixed(2)
                              .replace(".", ",")}
                            €
                          </p>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Resumen del pedido */}
            <aside className="h-fit rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="text-2xl font-black text-brand-navy">Resumen</h2>

              {/* Mensaje incentivo envío gratis */}
              {!isFreeShipping && (
                <div className="mt-5 rounded-2xl border border-brand-gold/30 bg-brand-gold/10 p-4 text-sm text-brand-navy">
                  <p>
                    💡 ¡Estás a <strong>{itemsNeededForFreeShipping}</strong>{" "}
                    producto{itemsNeededForFreeShipping !== 1 ? "s" : ""} del{" "}
                    <strong className="text-brand-gold-dark">
                      envío gratis
                    </strong>
                    !
                  </p>
                </div>
              )}

              <div className="mt-6 space-y-3.5 text-sm">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-500">Productos</p>
                  <p className="font-bold text-brand-navy">{totalItems}</p>
                </div>
                <div className="flex items-center justify-between">
                  <p className="font-medium text-gray-500">Envío</p>
                  <p className="font-bold text-brand-navy">
                    {isFreeShipping ? (
                      <span className="font-extrabold text-green-600">
                        Gratis
                      </span>
                    ) : (
                      `${currentShippingCost.toFixed(2).replace(".", ",")}€`
                    )}
                  </p>
                </div>

                <div className="my-2 h-px bg-gray-200" />

                <div className="flex items-center justify-between">
                  <p className="text-lg font-bold text-brand-navy">Total</p>
                  <p className="text-3xl font-black text-brand-navy">
                    {finalTotal.toFixed(2).replace(".", ",")}€
                  </p>
                </div>
              </div>

              {/* Campo para la Nota del Pedido */}
              <div className="mt-6">
                <label
                  htmlFor="order-note"
                  className="mb-2 block text-sm font-bold text-brand-navy"
                >
                  📝 Nota o instrucciones{" "}
                  <span className="text-xs font-normal text-gray-400">
                    (opcional)
                  </span>
                </label>
                <textarea
                  id="order-note"
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Escribe aquí cualquier apreciación, detalle para la entrega o indicación especial..."
                  className="w-full resize-none rounded-2xl border border-gray-200 bg-gray-50/50 p-3.5 text-sm text-brand-navy transition-all placeholder:text-gray-400 focus:border-brand-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20"
                />
              </div>

              {/* Botón de Pago PayPal */}
              <div className="relative z-0 mt-6">
                {paymentError && (
                  <p
                    role="alert"
                    className="mb-4 rounded-2xl bg-red-50 p-4 text-sm font-semibold text-red-600"
                  >
                    {paymentError}
                  </p>
                )}
                <PayPalButton
                  createOrder={handleCreateOrder}
                  onApprove={handleApprove}
                  onError={() =>
                    setPaymentError(
                      (actual) =>
                        actual ??
                        "Hubo un problema con PayPal. Si ves un cargo en tu cuenta, contáctanos antes de volver a pagar.",
                    )
                  }
                />
              </div>

              <Link
                href="/#catalogo"
                className="mt-4 block text-center text-sm font-semibold text-gray-500 transition hover:text-brand-navy"
              >
                ← Seguir comprando
              </Link>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
