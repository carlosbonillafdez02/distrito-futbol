export type StoredCartItem = {
  product_id: number;

  product_name: string;

  image?: string | null;

  quantity: number;

  unit_price: number;

  size?: string | null;

  version?: string | null;

  length?: string | null;

  customizations?:
    | {
        label: string;
        value: string;
      }[]
    | null;
};
