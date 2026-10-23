export type ProductCategory =
  | "Temporada Actual"
  | "Retro"
  | "Colaboración"
  | "Concept Kits";

export type ProductVersion = "Fan" | "Player";
export type ProductAudience = "Adulto" | "Mujer" | "Niño";
export type ProductType = "Camisetas" | "Chándales" | "Pantalones";
export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  images: string[];
  sizes: string[];
  league: string;
  team: string;
  category: ProductCategory;
  tags: string[];

  // Nuevo campo para distinguir el tipo de artículo
  product_type: ProductType;

  // Versión y Audiencia
  version: ProductVersion;
  audience: ProductAudience;

  // Configuraciones del producto
  is_customizable: boolean;
  has_patches: boolean;
  can_be_full_kit: boolean;

  is_active: boolean;
  created_at?: string;
}
