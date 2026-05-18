"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";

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
  // =========================
  // IMAGEN PRINCIPAL
  // =========================

  const [selectedImage, setSelectedImage] = useState(product.images?.[0] ?? "");

  // =========================
  // TALLAS ÚNICAS
  // =========================

  const sizes = [
    ...new Set(
      variants.map((v) => v.size).filter((v): v is string => Boolean(v)),
    ),
  ];

  // =========================
  // VERSIONES ÚNICAS
  // =========================

  const versions = useMemo(
    () => [
      ...new Set(
        variants.map((v) => v.version).filter((v): v is string => Boolean(v)),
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

  const [customValues, setCustomValues] = useState<Record<number, string>>({});

  // =========================
  // VARIANTE ACTIVA
  // =========================

  const activeVariant = useMemo(() => {
    return variants.find((variant) => {
      const sizeMatch = selectedSize ? variant.size === selectedSize : true;

      const versionMatch =
        versions.length > 0 ? variant.version === selectedVersion : true;

      return sizeMatch && versionMatch;
    });
  }, [variants, selectedSize, selectedVersion, versions]);

  // =========================
  // PRECIO BASE
  // =========================

  const basePrice = Number(activeVariant?.price ?? 0);

  // =========================
  // EXTRAS
  // =========================

  const extraPrice = useMemo(() => {
    return customizations.reduce((acc, customization) => {
      const value = customValues[customization.id];

      if (!value || value.trim() === "") {
        return acc;
      }

      return acc + Number(customization.extra_price);
    }, 0);
  }, [customValues, customizations]);

  const totalPrice = basePrice + extraPrice;

  return (
    <main className="min-h-screen bg-[#f9fafb] text-gray-900">
      <Navbar />

      <section className="mx-auto grid max-w-7xl gap-16 px-6 py-16 lg:grid-cols-2">
        {/* ========================= */}
        {/* GALERÍA */}
        {/* ========================= */}

        <div>
          {/* IMAGEN PRINCIPAL */}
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

          {/* MINIATURAS */}
          <div className="mt-4 grid grid-cols-4 gap-3">
            {product.images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(img)}
                className={`overflow-hidden rounded-2xl border transition ${
                  selectedImage === img
                    ? "border-black"
                    : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <Image
                  src={img}
                  alt={product.name}
                  width={300}
                  height={300}
                  className="aspect-square object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* ========================= */}
        {/* INFO */}
        {/* ========================= */}

        <div className="flex flex-col justify-center">
          {/* categorías */}
          <div className="mb-4 flex flex-wrap gap-2">
            {product.categories.map((category, index) => (
              <span
                key={index}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600"
              >
                {category}
              </span>
            ))}
          </div>

          {/* nombre */}
          <h1 className="text-5xl font-black tracking-tight">{product.name}</h1>

          {/* descripción */}
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-gray-500">
            {product.description}
          </p>

          {/* precio */}
          <p className="mt-8 text-4xl font-black">{totalPrice.toFixed(2)}€</p>

          {/* ========================= */}
          {/* TALLAS */}
          {/* ========================= */}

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
                    className={`rounded-2xl border px-5 py-3 font-medium transition ${
                      selectedSize === size
                        ? "border-black bg-black text-white"
                        : "border-gray-200 bg-white hover:border-black"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ========================= */}
          {/* VERSIONES */}
          {/* ========================= */}

          {versions.length > 0 && (
            <div className="mt-10">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-gray-500">
                Versión
              </p>

              <div className="flex flex-wrap gap-3">
                {versions.map((version) => (
                  <button
                    key={version}
                    onClick={() => setSelectedVersion(version)}
                    className={`rounded-2xl border px-5 py-3 font-medium transition ${
                      selectedVersion === version
                        ? "border-black bg-black text-white"
                        : "border-gray-200 bg-white hover:border-black"
                    }`}
                  >
                    {version}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ========================= */}
          {/* CUSTOMIZATIONS */}
          {/* ========================= */}

          {customizations.length > 0 && (
            <div className="mt-10 space-y-5">
              {customizations.map((customization) => (
                <div key={customization.id}>
                  <div className="mb-2 flex items-center justify-between">
                    <p className="font-medium text-gray-700">
                      {customization.label}
                    </p>

                    <p className="text-sm text-gray-500">
                      +{customization.extra_price}€
                    </p>
                  </div>

                  <input
                    type="text"
                    placeholder={customization.label}
                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 outline-none transition focus:border-black"
                    onChange={(e) =>
                      setCustomValues((prev) => ({
                        ...prev,
                        [customization.id]: e.target.value,
                      }))
                    }
                  />
                </div>
              ))}
            </div>
          )}

          {/* ========================= */}
          {/* BOTONES */}
          {/* ========================= */}

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <button className="rounded-2xl bg-black px-8 py-4 font-bold text-white transition hover:opacity-90">
              Añadir al carrito
            </button>

            <button className="rounded-2xl border border-gray-300 bg-white px-8 py-4 font-bold transition hover:border-black">
              Comprar ahora
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
