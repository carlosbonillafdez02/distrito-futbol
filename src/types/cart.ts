import {
  Product,
  ProductAudience,
  ProductVersion,
  ProductType,
} from "./product";

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  price: number;
  size: string;
  audience: ProductAudience; // "Adulto" | "Mujer" | "Niño"
  is_full_kit: boolean; // true si incluye pantalón (conjunto)
  version: ProductVersion; // "Fan" | "Player"
  product_type?: ProductType; // "Camisetas" | "Chándales" | "Pantalones" (o string equivalente)
  left_patch: string; // Nombre o ID del parche izquierdo
  right_patch: string; // Nombre o ID del parche derecho
  custom_name?: string;
  custom_number?: string;
}

// Lo único que el navegador envía al servidor al pagar: sin precios
export type LineaPedido = Pick<
  CartItem,
  | "quantity"
  | "size"
  | "is_full_kit"
  | "left_patch"
  | "right_patch"
  | "custom_name"
  | "custom_number"
> & { product_id: string };
