import { Product } from "./product";

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  price: number;
  size: string;
  age_group: string; // "Adulto" | "Niño"
  is_full_kit: boolean; // true si incluye pantalón (conjunto)
  version: string; // "Fan" | "Player"
  left_patch: string; // Nombre o ID del parche izquierdo
  right_patch: string; // Nombre o ID del parche derecho
  custom_name?: string;
  custom_number?: string;
}
