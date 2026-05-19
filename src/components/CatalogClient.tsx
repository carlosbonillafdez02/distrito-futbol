"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/src/components/ProductCard";
import { Product } from "@/src/types/product";

type Props = {
  products: Product[];
};

// 🧠 UI vs VALUE (IMPORTANTE)
const CATEGORIES = [
  { label: "Fútbol", value: "fútbol" },
  { label: "Camisetas", value: "camiseta" },
  { label: "Pantalones", value: "pantalón" },
  { label: "Chándals", value: "chándal" },
  { label: "Balones", value: "balón" },
  { label: "España", value: "españa" },
  { label: "Selecciones", value: "selección" },
];

export default function CatalogClient({ products }: Props) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // 🧠 toggle multi-filtro
  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) => {
      const exists = prev.includes(category);

      if (exists) {
        const updated = prev.filter((c) => c !== category);
        return updated;
      }

      return [...prev, category];
    });
  };

  // 🧠 filtro real
  const filteredProducts = useMemo(() => {
    if (!selectedCategories.length) return products;

    return products.filter((product) =>
      product.categories?.some((cat) => selectedCategories.includes(cat)),
    );
  }, [products, selectedCategories]);

  return (
    <section id="catalogo" className="mx-auto max-w-7xl px-6 py-20">
      {/* HEADER */}
      <div className="mb-10">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.25em] text-gray-400">
          Catálogo
        </p>

        <h2 className="text-4xl font-bold tracking-tight">Best sellers</h2>
      </div>

      {/* ========================= */}
      {/* CATEGORÍAS */}
      {/* ========================= */}
      <div className="mb-10 flex flex-wrap gap-3">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategories.includes(cat.value);

          return (
            <button
              key={cat.value}
              onClick={() => toggleCategory(cat.value)}
              className={`rounded-full border px-4 py-2 text-sm transition ${
                isActive
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-700 border-gray-200 hover:border-black"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* ========================= */}
      {/* PRODUCTS */}
      {/* ========================= */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-16 text-center">
          <p className="text-gray-500">No hay productos con esos filtros.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
