"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import { Product } from "@/types/product";
import { CartItem } from "@/types/cart";
import {
  PRICING_ADDONS,
  AVAILABLE_PATCHES,
  SIZES_BY_TYPE,
} from "@/lib/constants";
import { ChevronDown, Check, Ruler, Info } from "lucide-react";
import SizeGuideModal from "@/components/SizeGuideModal";

type Props = {
  product: Product;
  onAddToCart: (item: CartItem) => void;
  onPriceChange: (price: number) => void;
};

export default function ProductOptions({
  product,
  onAddToCart,
  onPriceChange,
}: Props) {
  // 1. Estados
  const [ageGroup, setAgeGroup] = useState<"Adulto" | "Niño">("Adulto");
  const [isFullKitAdult, setIsFullKitAdult] = useState(false);
  const [version, setVersion] = useState<"Fan" | "Player">("Fan");
  const [size, setSize] = useState("");
  const [customName, setCustomName] = useState("");
  const [customNumber, setCustomNumber] = useState("");

  const [leftPatch, setLeftPatch] = useState(AVAILABLE_PATCHES[0]);
  const [rightPatch, setRightPatch] = useState(AVAILABLE_PATCHES[0]);
  const [isLeftPatchOpen, setIsLeftPatchOpen] = useState(false);
  const [isRightPatchOpen, setIsRightPatchOpen] = useState(false);

  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);

  const patchesRef = useRef<HTMLDivElement>(null);

  // 2. Lógica derivada y Tallas centralizadas
  const isKid = ageGroup === "Niño";
  const isWomanProduct = Boolean(product.is_women);

  // Función helper para obtener las tallas según la configuración
  const getSizes = (kid: boolean, woman: boolean, ver: "Fan" | "Player") => {
    if (kid) return SIZES_BY_TYPE.kids;
    if (woman) return SIZES_BY_TYPE.women;
    if (ver === "Player") return SIZES_BY_TYPE.player;
    return SIZES_BY_TYPE.fan;
  };

  // Tallas actuales basadas en el estado
  const currentSizes = getSizes(isKid, isWomanProduct, version);

  // Verificamos si el producto soporta estas opciones directamente desde la BD
  const productAllowsPlayer = product.has_player_version !== false;
  const productAllowsPatches = product.has_patches !== false;
  const productAllowsFullKit = product.can_be_full_kit !== false;

  // Opciones de edad basadas en el producto
  const ageGroupOptions = product.has_kid_size
    ? (["Adulto", "Niño"] as const)
    : (["Adulto"] as const);

  // Las opciones se deshabilitan únicamente si es niño o si los datos de la BD no las admiten
  const isPlayerDisabled = isKid || !productAllowsPlayer;
  const isPatchesDisabled = isKid || !productAllowsPatches;

  // 3. Handlers
  const handleAgeGroupChange = (newAge: "Adulto" | "Niño") => {
    setAgeGroup(newAge);

    const newIsKid = newAge === "Niño";
    const newVersion = newIsKid || !productAllowsPlayer ? "Fan" : version;
    const nextSizes = getSizes(newIsKid, isWomanProduct, newVersion);

    if (size && !nextSizes.includes(size)) {
      setSize("");
    }

    if (newIsKid || !productAllowsPlayer) {
      setVersion("Fan");
    }
    if (newIsKid || !productAllowsPatches) {
      setLeftPatch(AVAILABLE_PATCHES[0]);
      setRightPatch(AVAILABLE_PATCHES[0]);
      setIsLeftPatchOpen(false);
      setIsRightPatchOpen(false);
    }
    if (newAge === "Adulto" && !productAllowsFullKit) {
      setIsFullKitAdult(false);
    }
  };

  const handleVersionChange = (newVersion: "Fan" | "Player") => {
    setVersion(newVersion);
    const nextSizes = getSizes(isKid, isWomanProduct, newVersion);

    if (size && !nextSizes.includes(size)) {
      setSize("");
    }
  };

  const currentPrice = useMemo(() => {
    let newPrice = Number(product.price) || 0;

    if (isKid) {
      newPrice += PRICING_ADDONS.KIDS_FULL_KIT;
    } else if (isFullKitAdult && productAllowsFullKit) {
      newPrice += PRICING_ADDONS.ADULT_FULL_KIT;
    }

    if (version === "Player" && !isPlayerDisabled) {
      newPrice += PRICING_ADDONS.PLAYER_VERSION;
    }

    if (leftPatch.id !== "none" && !isPatchesDisabled) {
      newPrice += PRICING_ADDONS.PATCH;
    }
    if (rightPatch.id !== "none" && !isPatchesDisabled) {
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
    leftPatch,
    rightPatch,
    customName,
    customNumber,
    product.price,
    product.is_customizable,
    isPlayerDisabled,
    isPatchesDisabled,
    isKid,
    isFullKitAdult,
    productAllowsFullKit,
  ]);

  useEffect(() => {
    onPriceChange(currentPrice);
  }, [currentPrice, onPriceChange]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        patchesRef.current &&
        !patchesRef.current.contains(event.target as Node)
      ) {
        setIsLeftPatchOpen(false);
        setIsRightPatchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleAddToCart = () => {
    if (!size) return;

    onAddToCart({
      id: crypto.randomUUID(),
      product,
      quantity: 1,
      size,
      age_group: ageGroup,
      is_full_kit: isKid ? true : isFullKitAdult && productAllowsFullKit,
      version: isPlayerDisabled ? "Fan" : version,
      left_patch: isPatchesDisabled
        ? AVAILABLE_PATCHES[0].name
        : leftPatch.name,
      right_patch: isPatchesDisabled
        ? AVAILABLE_PATCHES[0].name
        : rightPatch.name,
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
        {/* 1. EDAD / FORMATO */}
        {!isWomanProduct && (
          <div>
            <h3 className="mb-3 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-foreground">
              Formato
            </h3>
            <div
              className={`grid gap-3 ${product.has_kid_size ? "grid-cols-2" : "grid-cols-1"}`}
            >
              {ageGroupOptions.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleAgeGroupChange(g)}
                  className={`rounded-xl border py-3 text-sm font-medium transition-colors ${
                    ageGroup === g
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2. EQUIPACIÓN COMPLETA */}
        {!isWomanProduct && (isKid || productAllowsFullKit) && (
          <div>
            <h3 className="mb-3 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-foreground">
              ¿Añadir Pantalón?
              {!isKid && isFullKitAdult && (
                <span className="text-xs text-emerald-600">
                  +{PRICING_ADDONS.ADULT_FULL_KIT}€
                </span>
              )}
            </h3>

            {isKid ? (
              <div className="mt-2 flex items-start gap-2 rounded-xl border border-blue-500/20 bg-blue-500/10 p-3 text-sm text-blue-600 dark:text-blue-400">
                <Info className="mt-0.5 shrink-0" size={16} />
                <p>
                  Las tallas de niño siempre vienen como{" "}
                  <strong>equipación completa</strong> (camiseta + pantalón), lo
                  que supone un incremento de {PRICING_ADDONS.KIDS_FULL_KIT}€.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setIsFullKitAdult(false)}
                  className={`rounded-xl border py-2.5 text-sm font-medium transition-colors ${
                    !isFullKitAdult
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary"
                  }`}
                >
                  Solo Camiseta
                </button>
                <button
                  type="button"
                  onClick={() => setIsFullKitAdult(true)}
                  className={`rounded-xl border py-2.5 text-sm font-medium transition-colors ${
                    isFullKitAdult
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-foreground hover:border-primary"
                  }`}
                >
                  Conjunto Completo
                </button>
              </div>
            )}
          </div>
        )}

        {/* 3. VERSIÓN */}
        <div>
          <h3 className="mb-3 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-foreground">
            Versión de Camiseta
            {version === "Player" && !isPlayerDisabled && (
              <span className="text-xs text-emerald-600">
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
                  onClick={() => handleVersionChange(v)}
                  className={`rounded-xl border py-2.5 text-sm font-medium transition-colors ${
                    isDisabled
                      ? "border-border bg-muted text-muted-foreground cursor-not-allowed opacity-60"
                      : version === v
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-card text-foreground hover:border-primary"
                  }`}
                >
                  {v}
                </button>
              );
            })}
          </div>
          {isPlayerDisabled && (
            <p className="mt-2 text-xs text-muted-foreground">
              {isKid
                ? "La versión Player no está disponible para modelo de niño."
                : "La versión Player no está disponible para este producto."}
            </p>
          )}
        </div>

        {/* 4. PARCHES (IZQUIERDA Y DERECHA) */}
        <div ref={patchesRef} className="space-y-4">
          <h3 className="mb-3 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-foreground">
            Parches
            {!isPatchesDisabled &&
              (leftPatch.id !== "none" || rightPatch.id !== "none") && (
                <span className="text-xs text-emerald-600">
                  +
                  {(leftPatch.id !== "none" ? PRICING_ADDONS.PATCH : 0) +
                    (rightPatch.id !== "none" ? PRICING_ADDONS.PATCH : 0)}
                  €
                </span>
              )}
          </h3>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Manga Izquierda */}
            <div className="relative">
              <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                MANGA IZQUIERDA
              </label>
              <button
                type="button"
                disabled={isPatchesDisabled}
                onClick={() => {
                  setIsLeftPatchOpen(!isLeftPatchOpen);
                  setIsRightPatchOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left focus:outline-none transition-colors ${
                  isPatchesDisabled
                    ? "border-border bg-muted text-muted-foreground cursor-not-allowed opacity-60"
                    : "border-border bg-card text-foreground focus:ring-2 focus:ring-primary"
                }`}
              >
                <div className="flex items-center gap-3">
                  {leftPatch.image && (
                    <Image
                      src={leftPatch.image}
                      alt={leftPatch.name}
                      width={20}
                      height={20}
                      className={`object-contain ${isPatchesDisabled ? "opacity-40" : ""}`}
                    />
                  )}
                  <span
                    className={`text-sm font-medium ${isPatchesDisabled ? "text-muted-foreground" : "text-foreground"}`}
                  >
                    {leftPatch.name}
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  className={`text-muted-foreground transition-transform ${isLeftPatchOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isLeftPatchOpen && !isPatchesDisabled && (
                <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl border border-border bg-card shadow-lg">
                  {AVAILABLE_PATCHES.map((p) => (
                    <button
                      key={`left-${p.id}`}
                      type="button"
                      onClick={() => {
                        setLeftPatch(p);
                        setIsLeftPatchOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50 ${leftPatch.id === p.id ? "bg-muted/50" : ""}`}
                    >
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={20}
                          height={20}
                          className="object-contain"
                        />
                      ) : (
                        <div className="h-5 w-5 rounded-full bg-muted" />
                      )}
                      <span className="flex-1 text-sm font-medium text-foreground">
                        {p.name}
                      </span>
                      {leftPatch.id === p.id && (
                        <Check size={16} className="text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Manga Derecha */}
            <div className="relative">
              <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                MANGA DERECHA
              </label>
              <button
                type="button"
                disabled={isPatchesDisabled}
                onClick={() => {
                  setIsRightPatchOpen(!isRightPatchOpen);
                  setIsLeftPatchOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left focus:outline-none transition-colors ${
                  isPatchesDisabled
                    ? "border-border bg-muted text-muted-foreground cursor-not-allowed opacity-60"
                    : "border-border bg-card text-foreground focus:ring-2 focus:ring-primary"
                }`}
              >
                <div className="flex items-center gap-3">
                  {rightPatch.image && (
                    <Image
                      src={rightPatch.image}
                      alt={rightPatch.name}
                      width={20}
                      height={20}
                      className={`object-contain ${isPatchesDisabled ? "opacity-40" : ""}`}
                    />
                  )}
                  <span
                    className={`text-sm font-medium ${isPatchesDisabled ? "text-muted-foreground" : "text-foreground"}`}
                  >
                    {rightPatch.name}
                  </span>
                </div>
                <ChevronDown
                  size={18}
                  className={`text-muted-foreground transition-transform ${isRightPatchOpen ? "rotate-180" : ""}`}
                />
              </button>

              {isRightPatchOpen && !isPatchesDisabled && (
                <div className="absolute z-10 mt-2 w-full overflow-hidden rounded-xl border border-border bg-card shadow-lg">
                  {AVAILABLE_PATCHES.map((p) => (
                    <button
                      key={`right-${p.id}`}
                      type="button"
                      onClick={() => {
                        setRightPatch(p);
                        setIsRightPatchOpen(false);
                      }}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50 ${rightPatch.id === p.id ? "bg-muted/50" : ""}`}
                    >
                      {p.image ? (
                        <Image
                          src={p.image}
                          alt={p.name}
                          width={20}
                          height={20}
                          className="object-contain"
                        />
                      ) : (
                        <div className="h-5 w-5 rounded-full bg-muted" />
                      )}
                      <span className="flex-1 text-sm font-medium text-foreground">
                        {p.name}
                      </span>
                      {rightPatch.id === p.id && (
                        <Check size={16} className="text-primary" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {isPatchesDisabled && (
            <p className="mt-2 text-xs text-muted-foreground">
              {isKid
                ? "Los parches no están disponibles para modelo de niño."
                : "Los parches no están disponibles para este producto."}
            </p>
          )}
        </div>

        {/* 5. TALLA */}
        <div>
          <h3 className="mb-3 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-foreground">
            Talla
            <button
              type="button"
              onClick={() => setIsSizeGuideOpen(true)}
              className="group flex items-center gap-1.5 text-xs font-normal text-muted-foreground hover:text-foreground transition-colors"
            >
              <Ruler size={14} />
              <span className="underline decoration-border group-hover:decoration-foreground">
                Guía de tallas
              </span>
            </button>
          </h3>
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
            {currentSizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded-xl border py-3 text-sm font-bold transition-colors ${
                  size === s
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground hover:border-primary"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* 6. NOMBRE Y DORSAL */}
        {product.is_customizable && (
          <div className="rounded-2xl border border-border bg-muted/40 p-5">
            <h3 className="mb-4 flex items-center justify-between text-sm font-bold uppercase tracking-wider text-foreground">
              Personalizar Dorsal
              {(customName || customNumber) && (
                <span className="text-xs text-emerald-600">
                  +{PRICING_ADDONS.CUSTOM_NAME_NUMBER}€
                </span>
              )}
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
                  NOMBRE
                </label>
                <input
                  type="text"
                  maxLength={15}
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value.toUpperCase())}
                  placeholder="Ej: MESSI"
                  className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm uppercase text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-muted-foreground">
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
                  className="w-full rounded-xl border border-border bg-card px-4 py-2.5 text-sm text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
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
          className="mt-4 w-full rounded-xl bg-primary py-4 text-sm font-bold text-primary-foreground transition-transform active:scale-[0.98] hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {size ? "Añadir al carrito" : "Selecciona una talla"}
        </button>
      </div>
    </>
  );
}
