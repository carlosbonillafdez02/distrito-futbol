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
  address_line_2?: string;
  admin_area_1?: string;
  admin_area_2?: string;
  postal_code?: string;
  country_code?: string;
}

export interface PayPalShipping {
  address?: PayPalAddress;
}

export interface PayPalCapture {
  id: string;
  status: string;
  amount?: {
    currency_code?: string;
    value?: string;
  };
}

export interface PayPalPurchaseUnit {
  custom_id?: string;
  payments?: { captures?: PayPalCapture[] };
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
