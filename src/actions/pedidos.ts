"use server";

import { createClient } from "@supabase/supabase-js";
import { PayPalOrderDetails } from "@/types/paypal";
import { CartItem } from "@/types/cart";
import { resend } from "@/lib/resend";
import OrderConfirmationEmail from "@/emails/OrderConfirmationEmail";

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
          paypal_order_id: details.id, // <-- AQUÍ SE GUARDA EL ID DE PAYPAL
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
      age_group: item.age_group, // <-- CAMBIADO (antes gender)
      is_full_kit: item.is_full_kit, // <-- NUEVO
      version: item.version,
      left_patch: item.left_patch, // <-- CAMBIADO (antes patch)
      right_patch: item.right_patch, // <-- CAMBIADO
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

    // ==========================================
    // 5. ENVIAR EMAIL DE CONFIRMACIÓN AL CLIENTE
    // ==========================================
    if (customer_email !== "No especificado") {
      try {
        console.log("Iniciando envío de email para la orden:", orderId);

        // TRUCO PARA PROBAR EN DESARROLLO
        // Si estamos en localhost, lo mandamos a tu correo real para saltarnos
        // el problema de los emails falsos de las cuentas sandbox de PayPal.
        const sendTo =
          process.env.NODE_ENV === "development"
            ? "carlosbonillafdez02@gmail.com" // <-- Aquí te llegará en local
            : customer_email; // <-- Aquí llegará en producción

        const { data: emailData, error: emailError } = await resend.emails.send(
          {
            from: "Distrito Fútbol <onboarding@resend.dev>", // Cambia 'onboarding@resend.dev' cuando tengas dominio propio validado
            to: sendTo,
            subject: `Confirmación de tu pedido de Distrito Fútbol`,
            react: OrderConfirmationEmail({
              customerName: customer_name,
              orderId: orderId.toString(),
              total: totalAmount,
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
        // No retornamos false aquí, porque el pedido y el cobro SÍ fueron exitosos,
        // solo falló el aviso por correo.
      }
    }

    // Todo perfecto
    return { success: true };
  } catch (error) {
    console.error("Error general en el servidor:", error);
    return { success: false, error };
  }
}
