export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  images: string[];
  categories?: string[];
  sizes: string[];
  is_active: boolean;
}
