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
  category: string;
  tags: string[];
  is_active: boolean;
}
