export interface PayPalName {
  given_name?: string;
  surname?: string;
}

export interface PayPalPayer {
  name?: PayPalName;
  email_address?: string;
  payer_id?: string;
}

export interface PayPalAddress {
  address_line_1?: string;
  admin_area_2?: string;
  postal_code?: string;
  country_code?: string;
}

export interface PayPalShipping {
  address?: PayPalAddress;
}

export interface PayPalPurchaseUnit {
  amount?: {
    currency_code?: string;
    value?: string;
  };
  shipping?: PayPalShipping;
}

export interface PayPalOrderDetails {
  id: string;
  status: string;
  payer?: PayPalPayer;
  purchase_units?: PayPalPurchaseUnit[];
  [key: string]: unknown;
}
