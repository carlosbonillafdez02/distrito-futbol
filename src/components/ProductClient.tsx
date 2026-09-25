"use client";

import { useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";
import { Check } from "lucide-react";
import ProductOptions from "@/components/ProductOptions";
import { CartItem } from "@/types/cart";

type Props = {
  product: Product;
};

export default function ProductClient({ product }: Props) {
  const { addToCart } = useCart();
  const images = product.images || [];

  // Solo nos quedamos con los estados visuales (imágenes y notificaciones)
  const [mainImage, setMainImage] = useState<string>(images[0] || "");
  const [showToast, setShowToast] = useState(false);

  // SOLUCIÓN: Cambiamos a Omit<CartItem, "id"> para que encaje con ProductOptions
  const handleAddToCart = (item: Omit<CartItem, "id">) => {
    // Creamos el ID único usando los datos procesados (incluye si es Hombre/Mujer en la talla)
    const cartItemId = `${product.id}-${item.size}-${item.custom_name || ""}-${item.custom_number || ""}`;

    addToCart({
      id: cartItemId,
      product: item.product,
      quantity: item.quantity,
      size: item.size,
      custom_name: item.custom_name || undefined,
      custom_number: item.custom_number || undefined,
      price: item.price,
    });

    // Mostramos la notificación flotante
    setShowToast(true);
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

          {/* Precio base */}
          <div className="mt-8 mb-8">
            <p className="text-4xl font-black">
              {Number(product.price).toFixed(2).replace(".", ",")}€
            </p>
          </div>

          {/* 
            AQUÍ LLAMAMOS A NUESTRO NUEVO COMPONENTE 
            Le pasamos el producto y la función de añadir al carrito
          */}
          <ProductOptions product={product} onAddToCart={handleAddToCart} />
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
