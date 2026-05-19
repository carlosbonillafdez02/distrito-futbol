"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";

import { useCart } from "@/src/context/CartContext";

import { Product } from "@/src/types/product";
import { ProductVariant } from "@/src/types/variant";
import { ProductCustomization } from "@/src/types/customization";

type Props = {
  product: Product;
  variants: ProductVariant[];
  customizations: ProductCustomization[];
};

export default function ProductClient({
  product,
  variants,
  customizations,
}: Props) {
  const { addToCart } = useCart();

  // =========================
  // IMAGEN PRINCIPAL
  // =========================

  const [selectedImage, setSelectedImage] = useState(product.images?.[0] ?? "");

  // =========================
  // OPTIONS DINÁMICAS
  // =========================

  const sizes = useMemo(
    () => [
      ...new Set(
        variants
          .map((variant) => variant.size)
          .filter((size): size is string => Boolean(size)),
      ),
    ],
    [variants],
  );

  const versions = useMemo(
    () => [
      ...new Set(
        variants
          .map((variant) => variant.version)
          .filter((version): version is string => Boolean(version)),
      ),
    ],
    [variants],
  );

  const lengths = useMemo(
    () => [
      ...new Set(
        variants
          .map((variant) => variant.length)
          .filter((length): length is string => Boolean(length)),
      ),
    ],
    [variants],
  );

  // =========================
  // ESTADO
  // =========================

  const [selectedSize, setSelectedSize] = useState<string | null>(
    sizes[0] ?? null,
  );

  const [selectedVersion, setSelectedVersion] = useState<string | null>(
    versions[0] ?? null,
  );

  const [selectedLength, setSelectedLength] = useState<string | null>(
    lengths[0] ?? null,
  );

  const [customValues, setCustomValues] = useState<Record<number, string>>({});

  // =========================
  // VARIANTE ACTIVA
  // =========================

  const activeVariant = useMemo(() => {
    return (
      variants.find((variant) => {
        const sizeMatch = selectedSize ? variant.size === selectedSize : true;

        const versionMatch =
          versions.length > 0 ? variant.version === selectedVersion : true;

        const lengthMatch =
          lengths.length > 0 ? variant.length === selectedLength : true;

        return sizeMatch && versionMatch && lengthMatch;
      }) ?? null
    );
  }, [
    variants,
    selectedSize,
    selectedVersion,
    selectedLength,
    versions,
    lengths,
  ]);

  // =========================
  // PRECIOS
  // =========================

  const basePrice = Number(activeVariant?.price ?? 0);

  const customizationPrice = useMemo(() => {
    return customizations.reduce((acc, customization) => {
      const value = customValues[customization.id];

      if (!value || value.trim() === "") {
        return acc;
      }

      return acc + Number(customization.extra_price);
    }, 0);
  }, [customizations, customValues]);

  const totalPrice = basePrice + customizationPrice;

  // =========================
  // ADD TO CART
  // =========================

  const handleAddToCart = () => {
    const cartId = [
      product.id,
      selectedSize,
      selectedVersion,
      selectedLength,
      JSON.stringify(customValues),
    ].join("-");

    addToCart({
      id: cartId,

      product,

      quantity: 1,

      size: selectedSize,

      version: selectedVersion,

      length: selectedLength,

      customizations: customizations
        .filter((customization) => customValues[customization.id])
        .map((customization) => ({
          label: customization.label,
          value: customValues[customization.id],
          price: Number(customization.extra_price),
        })),

      unitPrice: totalPrice,
    });
  };

  return (
    <main className="min-h-screen bg-[#f9fafb] text-[#111827]">
      <Navbar />

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-12 lg:grid-cols-2">
        {/* GALERÍA */}

        <div className="space-y-4">
          <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
            <Image
              src={selectedImage}
              alt={product.name}
              width={1200}
              height={1200}
              className="h-full w-full object-cover"
              priority
            />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {product.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(image)}
                className={`overflow-hidden rounded-2xl border bg-white transition ${
                  selectedImage === image
                    ? "border-black"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <Image
                  src={image}
                  alt={product.name}
                  width={300}
                  height={300}
                  className="aspect-square object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* INFO */}

        <div className="flex flex-col justify-center">
          {/* categorías */}

          <div className="mb-5 flex flex-wrap gap-2">
            {product.categories?.map((category, index) => (
              <span
                key={index}
                className="rounded-full border border-gray-200 bg-white px-3 py-1 text-sm font-medium text-gray-600"
              >
                {category}
              </span>
            ))}
          </div>

          {/* título */}

          <h1 className="text-4xl font-black tracking-tight lg:text-5xl">
            {product.name}
          </h1>

          {/* descripción */}

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-500">
            {product.description}
          </p>

          {/* precio */}

          <div className="mt-8">
            <p className="text-4xl font-black">{totalPrice.toFixed(2)}€</p>

            {customizationPrice > 0 && (
              <p className="mt-1 text-sm text-gray-500">
                Incluye personalización
              </p>
            )}
          </div>

          {/* TALLAS */}

          {sizes.length > 0 && (
            <div className="mt-10">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                Talla
              </p>

              <div className="flex flex-wrap gap-3">
                {sizes.map((size) => (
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

          {/* VERSIONES */}

          {versions.length > 0 && (
            <div className="mt-8">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                Versión
              </p>

              <div className="flex flex-wrap gap-3">
                {versions.map((version) => (
                  <button
                    key={version}
                    onClick={() => setSelectedVersion(version)}
                    className={`rounded-2xl border px-5 py-3 text-sm font-semibold transition ${
                      selectedVersion === version
                        ? "border-black bg-black text-white"
                        : "border-gray-200 bg-white hover:border-gray-400"
                    }`}
                  >
                    {version}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* LENGTH */}

          {lengths.length > 0 && (
            <div className="mt-8">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                Longitud
              </p>

              <div className="flex flex-wrap gap-3">
                {lengths.map((length) => (
                  <button
                    key={length}
                    onClick={() => setSelectedLength(length)}
                    className={`rounded-2xl border px-5 py-3 text-sm font-semibold transition ${
                      selectedLength === length
                        ? "border-black bg-black text-white"
                        : "border-gray-200 bg-white hover:border-gray-400"
                    }`}
                  >
                    {length}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* CUSTOMIZATIONS */}

          {customizations.length > 0 && (
            <div className="mt-10 space-y-5">
              {customizations.map((customization) => (
                <div key={customization.id}>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-medium text-gray-700">
                      {customization.label}
                    </p>

                    <p className="text-sm font-semibold text-gray-500">
                      +{customization.extra_price}€
                    </p>
                  </div>

                  <input
                    type="text"
                    placeholder={customization.label}
                    value={customValues[customization.id] ?? ""}
                    onChange={(e) =>
                      setCustomValues((prev) => ({
                        ...prev,
                        [customization.id]: e.target.value,
                      }))
                    }
                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-black"
                  />
                </div>
              ))}
            </div>
          )}

          {/* BOTONES */}

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <button
              onClick={handleAddToCart}
              className="rounded-2xl bg-black px-8 py-4 font-bold text-white transition hover:opacity-90"
            >
              Añadir al carrito
            </button>

            <button className="rounded-2xl border border-gray-200 bg-white px-8 py-4 font-bold transition hover:border-gray-400">
              Comprar ahora
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
