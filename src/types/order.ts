export interface OrderFormData {
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  shipping_address: string;
}

export interface Order extends OrderFormData {
  id: string;
  total_amount: number;
  status: "pendiente_whatsapp" | "pagado" | "enviado";
  created_at: string;
}
