"use server";

import { createClient } from "@supabase/supabase-js";
import { PayPalOrderDetails } from "@/types/paypal";
import { CartItem } from "@/types/cart";
import { resend } from "@/lib/resend";
import OrderConfirmationEmail from "@/emails/OrderConfirmationEmail";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function guardarPedidoPayPal(
  details: PayPalOrderDetails,
  cart: CartItem[],
  totalAmount: number,
  customer_note?: string,
) {
  try {
    const payer = details.payer;
    const shipping = details.purchase_units?.[0]?.shipping;

    const customer_name =
      `${payer?.name?.given_name || ""} ${payer?.name?.surname || ""}`.trim() ||
      "Cliente Anónimo";
    const customer_email = payer?.email_address || "No especificado";

    let shipping_address = "Dirección no especificada";
    if (shipping?.address) {
      const { address_line_1, admin_area_2, postal_code, country_code } =
        shipping.address;
      shipping_address = [
        address_line_1,
        admin_area_2,
        postal_code,
        country_code,
      ]
        .filter(Boolean)
        .join(", ");
    }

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
          paypal_order_id: details.id,
          customer_note: customer_note || null,
        },
      ])
      .select("id")
      .single();

    if (orderError || !orderData) {
      console.error("Error al crear la orden:", orderError);
      return { success: false, error: orderError };
    }

    const orderId = orderData.id;

    const itemsToInsert = cart.map((item) => ({
      order_id: orderId,
      product_id: item.product.id,
      product_name: item.product.name,
      size: item.size,
      audience: item.product.audience,
      is_full_kit: item.is_full_kit,
      version: item.product.version,
      product_type:
        item.product_type || item.product.product_type || "Camisetas", // 👈 ¡Capturamos el product_type aquí!
      left_patch: item.left_patch,
      right_patch: item.right_patch,
      custom_name: item.custom_name || null,
      custom_number: item.custom_number || null,
      quantity: item.quantity,
      price_at_time: item.price,
    }));

    const { error: itemsError } = await supabase
      .from("order_items")
      .insert(itemsToInsert);

    if (itemsError) {
      console.error("Error al insertar los artículos:", itemsError);
      return { success: false, error: itemsError };
    }

    if (customer_email !== "No especificado") {
      try {
        console.log("Iniciando envío de email para la orden:", orderId);

        const sendTo =
          process.env.NODE_ENV === "development"
            ? "carlosbonillafdez02@gmail.com"
            : customer_email;

        const { data: emailData, error: emailError } = await resend.emails.send(
          {
            from: "Distrito Fútbol <distritofutbol12@gmail.com>",
            to: sendTo,
            subject: `Confirmación de tu pedido de Distrito Fútbol`,
            react: OrderConfirmationEmail({
              customerName: customer_name,
              orderId: orderId.toString(),
              total: totalAmount,
              items: cart,
            }),
          },
        );

        if (emailError) {
          console.error("Resend devolvió un error:", emailError);
        } else {
          console.log("Email enviado con éxito. ID:", emailData?.id);
        }
      } catch (emailException) {
        console.error("Excepción intentando enviar el email:", emailException);
      }
    }

    return { success: true };
  } catch (error) {
    console.error("Error general en el servidor:", error);
    return { success: false, error };
  }
}
