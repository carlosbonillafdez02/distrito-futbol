import { Product } from "./product";

export interface CartItem {
  id: string;
  product: Product;
  size: string;
  custom_name?: string;
  custom_number?: string;
  quantity: number;
  price: number;
}
