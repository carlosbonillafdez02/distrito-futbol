"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { CartItem } from "@/types/cart"; // 1. Importamos la interfaz centralizada

interface Props {
  product: Product;
  // 2. Usamos Omit porque el ID se genera en el ProductClient
  onAddToCart: (item: Omit<CartItem, "id">) => void;
}

export default function ProductOptions({ product, onAddToCart }: Props) {
  const [gender, setGender] = useState<"Hombre" | "Mujer">("Hombre");
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [customName, setCustomName] = useState("");
  const [customNumber, setCustomNumber] = useState("");

  const kidSizeKeys = ["14", "16"];
  const sizes = product.sizes || ["14", "16", "S", "M", "L", "XL", "XXL"];
  const kidSizes = sizes.filter((s) => kidSizeKeys.includes(s));
  const adultSizes = sizes.filter((s) => !kidSizeKeys.includes(s));

  // 3. El cálculo es correcto. Si hay texto en nombre O número, suma 3€
  const isCustomized = customName.trim() !== "" || customNumber.trim() !== "";
  const finalPrice = isCustomized
    ? Number(product.price) + 2.99
    : Number(product.price);

  const handleAddToCart = () => {
    if (!selectedSize) return;

    const sizeWithGender = `${gender} - ${selectedSize}`;

    // 4. Construimos el objeto respetando los opcionales de types/cart.ts
    const cartItem: Omit<CartItem, "id"> = {
      product,
      size: sizeWithGender,
      custom_name: customName.trim() ? customName.trim() : undefined,
      custom_number: customNumber.trim() ? customNumber.trim() : undefined,
      quantity: 1,
      price: finalPrice, // Pasamos el precio final calculado
    };

    onAddToCart(cartItem);
  };

  return (
    <div className="space-y-8">
      {/* SECCIÓN 1: CORTE (Hombre / Mujer) */}
      <div>
        <span className="text-sm font-semibold text-gray-900 block mb-3">
          Corte de la camiseta
        </span>
        <div className="flex gap-3">
          {["Hombre", "Mujer"].map((g) => (
            <button
              key={g}
              onClick={() => setGender(g as "Hombre" | "Mujer")}
              className={`flex-1 rounded-xl border py-3 text-sm font-medium transition-all ${
                gender === g
                  ? "border-black bg-black text-white shadow-md"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* SECCIÓN 2: TALLAS */}
      <div className="space-y-5">
        {/* Tallas Adulto */}
        {adultSizes.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-900">
                Tallas Adulto
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {adultSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex min-w-12 items-center justify-center rounded-xl border px-3 py-2 text-sm font-medium transition-all ${
                    selectedSize === size
                      ? "border-black bg-black text-white shadow-md"
                      : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Tallas Niño */}
        {kidSizes.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold text-gray-900">
                Tallas Niño / Infantil
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {kidSizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`flex min-w-17.5 items-center justify-center rounded-xl border px-3 py-2 text-sm font-medium transition-all ${
                    selectedSize === size
                      ? "border-black bg-black text-white shadow-md"
                      : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {size} años
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* SECCIÓN 3: PERSONALIZACIÓN */}
      <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
        <div className="mb-4">
          <h3 className="text-sm font-semibold text-gray-900">
            Personalización{" "}
            <span className="text-gray-500 font-normal">(+2,99 €)</span>
          </h3>
          <p className="text-xs text-gray-500 mt-1">
            Añade nombre, número o ambos por un coste único de 2,99€.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Nombre
            </label>
            <input
              type="text"
              placeholder="Ej. PEDRI"
              value={customName}
              onChange={(e) => setCustomName(e.target.value.toUpperCase())}
              className="w-full rounded-xl border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-black focus:ring-black outline-none border"
              maxLength={15}
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Dorsal
            </label>
            <input
              type="text"
              placeholder="Ej. 8"
              value={customNumber}
              onChange={(e) => {
                const val = e.target.value.replace(/\D/g, "");
                if (val.length <= 2) setCustomNumber(val);
              }}
              className="w-full rounded-xl border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-black focus:ring-black outline-none border"
            />
          </div>
        </div>
      </div>

      {/* BOTÓN */}
      <button
        onClick={handleAddToCart}
        disabled={!selectedSize}
        className={`w-full rounded-2xl py-4 text-base font-bold text-white transition-all shadow-lg
          ${
            !selectedSize
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-black hover:bg-gray-800 hover:shadow-xl hover:-translate-y-0.5"
          }
        `}
      >
        {!selectedSize
          ? "Selecciona una talla"
          : `Añadir al carrito - ${finalPrice.toFixed(2).replace(".", ",")} €`}
      </button>
    </div>
  );
}
