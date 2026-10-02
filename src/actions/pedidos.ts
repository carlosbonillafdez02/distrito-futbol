"use server";

import { createClient } from "@supabase/supabase-js";
import { PayPalOrderDetails } from "@/types/paypal";
import { CartItem } from "@/types/cart";

// Inicializamos Supabase
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function guardarPedidoPayPal(
  details: PayPalOrderDetails,
  cart: CartItem[],
  totalAmount: number,
) {
  try {
    // 1. Extraer datos del comprador que nos devuelve PayPal
    const payer = details.payer;
    const shipping = details.purchase_units?.[0]?.shipping;

    const customer_name =
      `${payer?.name?.given_name || ""} ${payer?.name?.surname || ""}`.trim() ||
      "Cliente Anónimo";
    const customer_email = payer?.email_address || "No especificado";

    // Construir la dirección si PayPal nos la envía
    let shipping_address = "Dirección no especificada";
    if (shipping?.address) {
      const { address_line_1, admin_area_2, postal_code, country_code } =
        shipping.address;
      // Filtramos los valores vacíos para que la dirección quede limpia
      shipping_address = [
        address_line_1,
        admin_area_2,
        postal_code,
        country_code,
      ]
        .filter(Boolean)
        .join(", ");
    }

    // 2. Insertar el pedido en la tabla 'orders'
    const { data: orderData, error: orderError } = await supabase
      .from("orders")
      .insert([
        {
          customer_name: customer_name,
          customer_email: customer_email,
          customer_phone: null,
          shipping_address: shipping_address,
          total_amount: totalAmount,
          status: "pagado_paypal",
        },
      ])
      .select("id")
      .single();

    if (orderError || !orderData) {
      console.error("Error al crear la orden:", orderError);
      return { success: false, error: orderError };
    }

    const orderId = orderData.id;

    // 3. Preparar las líneas del pedido basándonos en el carrito actual
    const itemsToInsert = cart.map((item) => ({
      order_id: orderId,
      product_id: item.product.id,
      product_name: item.product.name,
      size: item.size,
      gender: item.gender,
      version: item.version,
      sleeve: item.sleeve,
      patch: item.patch,
      custom_name: item.custom_name || null,
      custom_number: item.custom_number || null,
      quantity: item.quantity,
      price_at_time: item.price,
    }));

    // 4. Insertar todos los artículos en la tabla 'order_items'
    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(itemsToInsert);

    if (itemsError) {
      console.error("Error al insertar los artículos:", itemsError);
      return { success: false, error: itemsError };
    }

    // Todo perfecto
    return { success: true };
  } catch (error) {
    console.error("Error general en el servidor:", error);
    return { success: false, error };
  }
}
