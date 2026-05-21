export type StoredCartItem = {
  product_id: number;
  product_name: string;

  quantity: number;
  unitPrice: number;

  size?: string | null;
  version?: string | null;
  length?: string | null;

  image?: string | null;

  customizations?: {
    label: string;
    value: string;
  }[];
};
