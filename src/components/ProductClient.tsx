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

  const [mainImage, setMainImage] = useState<string>(images[0] || "");
  const [showToast, setShowToast] = useState(false);

  const [totalPrice, setTotalPrice] = useState<number>(Number(product.price));

  const handleAddToCart = (item: Omit<CartItem, "id">) => {
    // Generamos el ID único del producto en el carrito usando 'audience' en vez de 'age_group'
    const cartItemId = `${product.id}-${item.audience}-${item.is_full_kit ? "kit" : "shirt"}-${item.size}-${item.version}-${item.left_patch || "none"}-${item.right_patch || "none"}-${item.custom_name || ""}-${item.custom_number || ""}`;

    addToCart({
      id: cartItemId,
      product: item.product,
      quantity: item.quantity,
      size: item.size,
      version: item.version,
      audience: item.audience, // Actualizado de age_group a audience
      is_full_kit: item.is_full_kit,
      left_patch: item.left_patch,
      right_patch: item.right_patch,
      custom_name: item.custom_name || undefined,
      custom_number: item.custom_number || undefined,
      price: item.price,
    });

    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2500);
  };

  return (
    <main className="min-h-screen bg-[#f9fafb] text-brand-navy">
      <Navbar />

      {/* El grid padre */}
      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-12 lg:grid-cols-2">
        {/* 
          1. AÑADIDO 'min-w-0' A ESTE DIV: 
          Esto evita que el carrusel de miniaturas expanda el grid más allá del móvil.
        */}
        <div className="space-y-4 min-w-0">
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
                    ${mainImage === img ? "border-brand-navy" : "border-transparent opacity-70 hover:opacity-100"}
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

        {/* 
          2. AÑADIDO 'min-w-0' A ESTE DIV POR PRECAUCIÓN:
          Por si acaso dentro de <ProductOptions /> tienes algún flex sin flex-wrap (ej. botones de tallas) 
          que también intente desbordar.
        */}
        <div className="flex flex-col justify-center min-w-0">
          <h1 className="text-4xl font-black tracking-tight lg:text-5xl wrap-break-word text-brand-navy">
            {product.name}
          </h1>

          {product.description && (
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-500">
              {product.description}
            </p>
          )}

          {/* PRECIOS Y DESCUENTO */}
          <div className="mb-8 mt-8">
            {(() => {
              const discount = product.discount || 0;
              const hasDiscount = discount > 0;
              const basePrice = Number(product.price);

              // El totalPrice que viene de ProductOptions ya incluye el descuento base + extras seleccionados
              // Si queremos mostrar el desglose base rebajado:
              const discountedBasePrice = hasDiscount
                ? basePrice - (basePrice * discount) / 100
                : basePrice;

              return (
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <p
                      className={`text-4xl font-black ${hasDiscount ? "text-red-600" : "text-brand-navy"}`}
                    >
                      {totalPrice.toFixed(2).replace(".", ",")}€
                    </p>
                    {hasDiscount && (
                      <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-black tracking-wider text-red-600">
                        -{discount}%
                      </span>
                    )}
                  </div>

                  {hasDiscount && (
                    <p className="text-sm text-gray-400 line-through font-semibold">
                      Precio original base:{" "}
                      {basePrice.toFixed(2).replace(".", ",")}€
                    </p>
                  )}

                  {totalPrice > discountedBasePrice && (
                    <p className="text-sm text-gray-500">
                      (Incluye personalización / extras sobre la base rebajada
                      de {discountedBasePrice.toFixed(2).replace(".", ",")}€)
                    </p>
                  )}
                </div>
              );
            })()}
          </div>

          <ProductOptions
            product={product}
            onAddToCart={handleAddToCart}
            onPriceChange={setTotalPrice}
          />
        </div>
      </section>

      {/* Toast flotante */}
      <div
        className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl bg-brand-navy px-5 py-4 text-white shadow-2xl transition-all duration-300 ${
          showToast
            ? "translate-y-0 scale-100 opacity-100"
            : "pointer-events-none translate-y-4 scale-95 opacity-0"
        }`}
      >
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500 text-white">
          <Check className="h-3.5 w-3.5 stroke-[3px]" />
        </div>
        <div>
          <p className="text-sm font-bold">¡Producto añadido!</p>
          <p className="line-clamp-1 text-xs text-gray-300">{product.name}</p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
