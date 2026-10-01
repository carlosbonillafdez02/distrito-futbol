export type ProductCategory =
  | "Temporada Actual"
  | "Retro"
  | "Colaboración"
  | "Edición Especial";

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
  is_customizable: boolean;
  has_player_version: boolean;
  has_patches: boolean;
  has_long_sleeve: boolean; // Nuevo atributo
  is_active: boolean;
}
