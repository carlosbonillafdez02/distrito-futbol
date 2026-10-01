"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import { Product } from "@/types/product";
import { CartItem } from "@/types/cart";
import {
  PRICING_ADDONS,
  AVAILABLE_PATCHES,
  KIDS_SIZES,
  ADULT_SIZES,
} from "@/lib/constants";
import { ChevronDown, Check, Ruler, Info } from "lucide-react";
import SizeGuideModal from "@/components/SizeGuideModal";

type Props = {
  product: Product;
  onAddToCart: (item: Omit<CartItem, "id">) => void;
  onPriceChange: (price: number) => void;
};

export default function ProductOptions({
  product,
  onAddToCart,
  onPriceChange,
}: Props) {
  const [gender, setGender] = useState<"Hombre" | "Mujer" | "Niño">("Hombre");
  const [version, setVersion] = useState<"Fan" | "Player">("Fan");
  const [sleeve, setSleeve] = useState<"Corta" | "Larga">("Corta");
  const [size, setSize] = useState("");
  const [customName, setCustomName] = useState("");
  const [customNumber, setCustomNumber] = useState("");

  const [selectedPatch, setSelectedPatch] = useState(AVAILABLE_PATCHES[0]);
  const [isPatchDropdownOpen, setIsPatchDropdownOpen] = useState(false);

  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentSizes = gender === "Niño" ? KIDS_SIZES : ADULT_SIZES;
  const isKid = gender === "Niño";

  // Verificamos si el producto soporta estas opciones
  const productAllowsPlayer = product.has_player_version !== false;
  const productAllowsPatches = product.has_patches !== false;
  const productAllowsLongSleeve = product.has_long_sleeve !== false;

  // Las opciones se deshabilitan si es niño O si el producto no las admite
  const isPlayerDisabled = isKid || !productAllowsPlayer;
  const isPatchesDisabled = isKid || !productAllowsPatches;

  // La manga larga se deshabilita si el producto no la admite
  const isLongSleeveDisabled = !productAllowsLongSleeve;

  const handleGenderChange = (newGender: "Hombre" | "Mujer" | "Niño") => {
    setGender(newGender);
    const newSizes = newGender === "Niño" ? KIDS_SIZES : ADULT_SIZES;
    if (!newSizes.includes(size)) {
      setSize("");
    }

    // Reseteamos si cambia a niño o si el producto de por sí no lo admite
    if (newGender === "Niño" || !productAllowsPlayer) {
      setVersion("Fan");
    }
    if (newGender === "Niño" || !productAllowsPatches) {
      setSelectedPatch(AVAILABLE_PATCHES[0]);
      setIsPatchDropdownOpen(false);
    }
  };

  const currentPrice = useMemo(() => {
    let newPrice = Number(product.price) || 0;

    // Incremento por ser equipación de niño completa
    if (isKid) {
      newPrice += PRICING_ADDONS.KIDS_FULL_KIT;
    }

    if (version === "Player" && !isPlayerDisabled) {
      newPrice += PRICING_ADDONS.PLAYER_VERSION;
    }
    if (selectedPatch.id !== "none" && !isPatchesDisabled) {
      newPrice += PRICING_ADDONS.PATCH;
    }

    if (
      product.is_customizable &&
      (customName.trim() !== "" || customNumber.trim() !== "")
    ) {
      newPrice += PRICING_ADDONS.CUSTOM_NAME_NUMBER;
    }

    return newPrice;
  }, [
    version,
    selectedPatch,
    customName,
    customNumber,
    product.price,
    product.is_customizable,
    isPlayerDisabled,
    isPatchesDisabled,
    isKid,
  ]);

  useEffect(() => {
    onPriceChange(currentPrice);
  }, [currentPrice, onPriceChange]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsPatchDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAddToCart = () => {
    if (!size) return;

    onAddToCart({
      product,
      quantity: 1,
      size,
      gender,
      version: isPlayerDisabled ? "Fan" : version,
      sleeve: isLongSleeveDisabled ? "Corta" : sleeve,
      patch: isPatchesDisabled ? AVAILABLE_PATCHES[0].name : selectedPatch.name,
      custom_name: product.is_customizable ? customName.trim() : "",
      custom_number: product.is_customizable ? customNumber.trim() : "",
      price: currentPrice,
    });
  };

  return (
    <>
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
      />

      <div className="space-y-8">
        {/* 1. CORTE */}
        <div>
          <h3 className="mb-3 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-gray-900">
            Corte
            {isKid && (
              <span className="text-xs text-green-600">
                +{PRICING_ADDONS.KIDS_FULL_KIT}€
              </span>
            )}
          </h3>
          <div className="grid grid-cols-3 gap-3">
            {(["Hombre", "Mujer", "Niño"] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => handleGenderChange(g)}
                className={`rounded-xl border py-3 text-sm font-medium transition-colors ${
                  gender === g
                    ? "border-black bg-black text-white"
                    : "border-gray-200 bg-white text-gray-700 hover:border-black"
                }`}
              >
                {g}
              </button>
            ))}
          </div>

          {/* Banner de aviso para niños */}
          {isKid && (
            <div className="mt-3 flex items-start gap-2 rounded-xl border border-blue-100 bg-blue-50 p-3 text-sm text-blue-800">
              <Info className="mt-0.5 shrink-0" size={16} />
              <p>
                Las tallas de niño vienen como{" "}
                <strong>equipación completa</strong> (camiseta + pantalón), lo
                que supone un incremento de {PRICING_ADDONS.KIDS_FULL_KIT}€.
              </p>
            </div>
          )}
        </div>

        {/* 2. VERSIÓN & MANGAS */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <h3 className="mb-3 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-gray-900">
              Versión
              {version === "Player" && !isPlayerDisabled && (
                <span className="text-xs text-green-600">
                  +{PRICING_ADDONS.PLAYER_VERSION}€
                </span>
              )}
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {(["Fan", "Player"] as const).map((v) => {
                const isDisabled = v === "Player" && isPlayerDisabled;
                return (
                  <button
                    key={v}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => setVersion(v)}
                    className={`rounded-xl border py-2.5 text-sm font-medium transition-colors ${
                      isDisabled
                        ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed opacity-60"
                        : version === v
                          ? "border-black bg-black text-white"
                          : "border-gray-200 bg-white text-gray-700 hover:border-black"
                    }`}
                  >
                    {v}
                  </button>
                );
              })}
            </div>
            {isPlayerDisabled && (
              <p className="mt-2 text-xs text-gray-500">
                {isKid
                  ? "La versión Player no está disponible para modelo de niño."
                  : "La versión Player no está disponible para este producto."}
              </p>
            )}
          </div>

          <div>
            <h3 className="mb-3 text-sm font-bold uppercase tracking-wider text-gray-900">
              Mangas
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {(["Corta", "Larga"] as const).map((s) => {
                const isDisabled = s === "Larga" && isLongSleeveDisabled;
                return (
                  <button
                    key={s}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => setSleeve(s)}
                    className={`rounded-xl border py-2.5 text-sm font-medium transition-colors ${
                      isDisabled
                        ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed opacity-60"
                        : sleeve === s
                          ? "border-black bg-black text-white"
                          : "border-gray-200 bg-white text-gray-700 hover:border-black"
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
            {isLongSleeveDisabled && (
              <p className="mt-2 text-xs text-gray-500">
                Manga larga no disponible.
              </p>
            )}
          </div>
        </div>

        {/* 3. PARCHES */}
        <div className="relative" ref={dropdownRef}>
          <h3 className="mb-3 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-gray-900">
            Parches
            {selectedPatch.id !== "none" && !isPatchesDisabled && (
              <span className="text-xs text-green-600">
                +{PRICING_ADDONS.PATCH}€
              </span>
            )}
          </h3>

          <button
            type="button"
            disabled={isPatchesDisabled}
            onClick={() => setIsPatchDropdownOpen(!isPatchDropdownOpen)}
            className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left focus:outline-none transition-colors ${
              isPatchesDisabled
                ? "border-gray-200 bg-gray-100 text-gray-400 cursor-not-allowed opacity-60"
                : "border-gray-300 bg-white text-gray-900 focus:ring-2 focus:ring-black"
            }`}
          >
            <div className="flex items-center gap-3">
              {selectedPatch.image && (
                <Image
                  src={selectedPatch.image}
                  alt={selectedPatch.name}
                  width={24}
                  height={24}
                  className={`object-contain ${isPatchesDisabled ? "opacity-40" : ""}`}
                />
              )}
              <span
                className={`text-sm font-medium ${isPatchesDisabled ? "text-gray-400" : "text-gray-900"}`}
              >
                {selectedPatch.name}
              </span>
            </div>
            <ChevronDown
              size={18}
              className={`text-gray-400 transition-transform ${
                isPatchDropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isPatchesDisabled ? (
            <p className="mt-2 text-xs text-gray-500">
              {isKid
                ? "Los parches no están disponibles para modelo de niño."
                : "Los parches no están disponibles para este producto."}
            </p>
          ) : (
            isPatchDropdownOpen && (
              <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-lg">
                {AVAILABLE_PATCHES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedPatch(p);
                      setIsPatchDropdownOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-gray-50 ${
                      selectedPatch.id === p.id ? "bg-gray-50" : ""
                    }`}
                  >
                    {p.image ? (
                      <Image
                        src={p.image}
                        alt={p.name}
                        width={24}
                        height={24}
                        className="object-contain"
                      />
                    ) : (
                      <div className="h-6 w-6 rounded-full bg-gray-100" />
                    )}
                    <span className="flex-1 text-sm font-medium text-gray-900">
                      {p.name}
                    </span>
                    {selectedPatch.id === p.id && (
                      <Check size={16} className="text-black" />
                    )}
                  </button>
                ))}
              </div>
            )
          )}
        </div>

        {/* 4. TALLA */}
        <div>
          <h3 className="mb-3 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-gray-900">
            Talla
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(true)}
              className="group flex items-center gap-1.5 text-xs font-normal text-gray-500 hover:text-black transition-colors"
            >
              <Ruler size={14} />
              <span className="underline decoration-gray-300 group-hover:decoration-black">
                Guía de tallas
              </span>
            </button>
          </h3>
          <div className="grid grid-cols-5 gap-2">
            {currentSizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-xl border py-3 text-sm font-bold transition-colors ${
                  size === s
                    ? "border-black bg-black text-white"
                    : "border-gray-200 bg-white text-gray-900 hover:border-black"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* 5. NOMBRE Y DORSAL */}
        {product.is_customizable && (
          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-5">
            <h3 className="mb-4 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-gray-900">
              Personalizar Dorsal
              {(customName || customNumber) && (
                <span className="text-xs text-green-600">
                  +{PRICING_ADDONS.CUSTOM_NAME_NUMBER}€
                </span>
              )}
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  NOMBRE
                </label>
                <input
                  type="text"
                  maxLength={15}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                  placeholder="Ej: MESSI"
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm uppercase transition-colors focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-600">
                  DORSAL
                </label>
                <input
                  type="text"
                  maxLength={2}
                  value={customNumber}
                  onChange={(e) =>
                    setCustomNumber(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Ej: 10"
                  className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm transition-colors focus:border-black focus:outline-none focus:ring-1 focus:ring-black"
                />
              </div>
            </div>
          </div>
        )}

        {/* BOTÓN DE AÑADIR AL CARRITO */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={!size}
          className="mt-4 w-full rounded-xl bg-black py-4 text-sm font-bold text-white transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 hover:bg-gray-900"
        >
          {size ? "Añadir al carrito" : "Selecciona una talla"}
        </button>
      </div>
    </>
  );
}
