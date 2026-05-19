import { Product } from "./product";

export type CartItem = {
  id: string;

  product: Product;

  quantity: number;

  size?: string | null;

  version?: string | null;

  length?: string | null;

  customizations?: {
    label: string;
    value: string;
    price: number;
  }[];

  unitPrice: number;
};
