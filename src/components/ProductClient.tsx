"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";
import { Check, ShoppingBag } from "lucide-react";

type Props = {
  product: Product;
};

export default function ProductClient({ product }: Props) {
  const { addToCart } = useCart();

  // Asegurarnos de que siempre sea un array válido
  const images = product.images || [];

  // Estados
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes?.[0] || "L",
  );
  const [customName, setCustomName] = useState<string>("");
  const [customNumber, setCustomNumber] = useState<string>("");

  // Estado para controlar qué imagen se ve en grande
  const [mainImage, setMainImage] = useState<string>(images[0] || "");

  // Estado para la notificación flotante (toast)
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    // Creamos un ID único para el carrito basado en lo que ha elegido
    const cartItemId = `${product.id}-${selectedSize}-${customName}-${customNumber}`;

    addToCart({
      id: cartItemId,
      product: product,
      quantity: 1,
      size: selectedSize,
      custom_name: customName.trim() !== "" ? customName : undefined,
      custom_number: customNumber.trim() !== "" ? customNumber : undefined,
    });

    // Mostramos la notificación flotante
    setShowToast(true);

    // La ocultamos automáticamente tras 2.5 segundos
    setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };

  return (
    <main className="min-h-screen bg-[#f9fafb] text-[#111827]">
      <Navbar />

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-12 lg:grid-cols-2">
        {/* GALERÍA DE IMÁGENES */}
        <div className="space-y-4">
          {/* Imagen Principal */}
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-gray-200 bg-white">
            {mainImage ? (
              <Image
                src={mainImage}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400">
                Sin imagen
              </div>
            )}
          </div>

          {/* Miniaturas (Solo se muestran si hay más de 1 imagen) */}
          {images.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setMainImage(img)}
                  className={`
                    relative aspect-square w-24 shrink-0 overflow-hidden rounded-2xl border-2 transition-all
                    ${mainImage === img ? "border-black" : "border-transparent opacity-70 hover:opacity-100"}
                  `}
                >
                  <Image
                    src={img}
                    alt={`${product.name} vista ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* INFO DEL PRODUCTO */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl font-black tracking-tight lg:text-5xl">
            {product.name}
          </h1>

          {product.description && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-500">
              {product.description}
            </p>
          )}

          <div className="mt-8">
            <p className="text-4xl font-black">
              {Number(product.price).toFixed(2)}€
            </p>
          </div>

          {/* TALLAS */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-10">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                Talla
              </p>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-2xl border px-5 py-3 text-sm font-semibold transition ${
                      selectedSize === size
                        ? "border-black bg-black text-white"
                        : "border-gray-200 bg-white hover:border-gray-400"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* PERSONALIZACIÓN MVP */}
          <div className="mt-10 space-y-5">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-gray-500">
              Personalización (Opcional)
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Nombre
                </label>
                <input
                  type="text"
                  placeholder="Ej: BELLINGHAM"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                  className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 uppercase outline-none transition focus:border-black"
                  maxLength={15}
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Dorsal
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="Ej: 5"
                  value={customNumber}
                  onChange={(e) =>
                    setCustomNumber(e.target.value.replace(/[^0-9]/g, ""))
                  }
                  className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-black"
                  maxLength={2}
                />
              </div>
            </div>
          </div>

          {/* BOTONES */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={handleAddToCart}
              className="flex items-center justify-center gap-2 rounded-2xl bg-black px-8 py-4 font-bold text-white transition hover:opacity-90 active:scale-[0.98]"
            >
              <ShoppingBag className="h-5 w-5" />
              Añadir al carrito
            </button>
          </div>
        </div>
      </section>

      {/* Toast flotante de notificación */}
      <div
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-black px-5 py-4 text-white shadow-2xl transition-all duration-300 ${
          showToast
            ? "translate-y-0 opacity-100 scale-100"
            : "translate-y-4 opacity-0 scale-95 pointer-events-none"
        }`}
      >
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-white">
          <Check className="h-3.5 w-3.5 stroke-3" />
        </div>
        <div>
          <p className="text-sm font-bold">¡Producto añadido!</p>
          <p className="text-xs text-gray-400 line-clamp-1">{product.name}</p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
