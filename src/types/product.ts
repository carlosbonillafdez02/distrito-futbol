export type ProductCategory =
  | "Temporada Actual"
  | "Retro"
  | "Colaboración"
  | "Concept Kits";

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
  is_women: boolean;
  is_customizable: boolean;
  has_player_version: boolean;
  has_patches: boolean;
  has_kid_size: boolean;
  can_be_full_kit: boolean;
  is_active: boolean;
}
