import { AVAILABLE_PATCHES, PRICING_ADDONS } from "@/lib/constants";
import { Product } from "@/types/product";

// Única fuente de verdad de los precios: la usan la ficha de producto y el
// carrito (para mostrarlos) y el servidor (para cobrarlos).

export const FREE_SHIPPING_THRESHOLD = 5;
export const SHIPPING_COST = 6.99;

export const NO_PATCH_NAME = AVAILABLE_PATCHES[0].name;

const SIZE_EXTRA_PRICE: Record<string, number> = { XXL: 1, "3XL": 2, "4XL": 3 };

export const getSizeExtraPrice = (size: string) => SIZE_EXTRA_PRICE[size] ?? 0;

export type OpcionesPrecio = {
  size: string;
  is_full_kit: boolean;
  left_patch: string;
  right_patch: string;
  custom_name?: string;
  custom_number?: string;
};

export function calcularPrecioUnitario(
  product: Product,
  opciones: OpcionesPrecio,
): number {
  const base = Number(product.price) || 0;
  const discount = product.discount || 0;
  let price = discount > 0 ? base - (base * discount) / 100 : base;

  price += getSizeExtraPrice(opciones.size);

  // En niño el conjunto completo ya va incluido en el precio
  if (
    opciones.is_full_kit &&
    product.audience !== "Niño" &&
    product.can_be_full_kit !== false
  ) {
    price += PRICING_ADDONS.ADULT_FULL_KIT;
  }

  if (product.has_patches !== false) {
    if (opciones.left_patch !== NO_PATCH_NAME) price += PRICING_ADDONS.PATCH;
    if (opciones.right_patch !== NO_PATCH_NAME) price += PRICING_ADDONS.PATCH;
  }

  if (
    product.is_customizable &&
    (opciones.custom_name?.trim() || opciones.custom_number?.trim())
  ) {
    price += PRICING_ADDONS.CUSTOM_NAME_NUMBER;
  }

  return price;
}

export function calcularEnvio(totalItems: number): number {
  return totalItems >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
}
