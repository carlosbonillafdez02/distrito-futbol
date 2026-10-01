import { Product } from "./product";

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  price: number;
  size: string;
  gender: string; // "Hombre" | "Mujer"
  version: string; // "Fan" | "Player"
  sleeve: string; // "Corta" | "Larga"
  patch: string; // ID o Nombre del parche
  custom_name?: string;
  custom_number?: string;
}
