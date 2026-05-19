import { Product } from "./product";

export type CartCustomization = {
  label: string;
  value: string;
  price: number;
};

export type CartItem = {
  id: string;

  product: Product;

  quantity: number;

  unitPrice: number;

  size?: string | null;
  version?: string | null;
  length?: string | null;

  customizations?: CartCustomization[];
};
