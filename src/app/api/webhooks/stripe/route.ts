import Stripe from "stripe";
import { headers } from "next/headers";

import { stripe } from "@/src/lib/stripe";
import { resend } from "@/src/lib/resend";
import { supabaseAdmin } from "@/src/lib/supabase-admin";

import { CartItem } from "@/src/types/cart";

export async function POST(req: Request) {
  const body = await req.text();

  const signature = (await headers()).get("stripe-signature");

  if (!signature) {
    return new Response("No signature", { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!,
    );
  } catch (error) {
    console.error("Webhook error:", error);

    return new Response("Webhook Error", { status: 400 });
  }

  // =====================================
  // CHECKOUT COMPLETADO
  // =====================================

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;

    // =========================
    // CART ITEMS
    // =========================

    const cartItems: CartItem[] = JSON.parse(session.metadata?.cart ?? "[]");

    // =========================
    // CREAR PEDIDO
    // =========================

    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .insert({
        stripe_session_id: session.id,

        customer_email: session.customer_details?.email ?? null,
        customer_name: session.customer_details?.name ?? null,
        customer_phone: session.customer_details?.phone ?? null,

        shipping_address:
          (
            session as Stripe.Checkout.Session & {
              shipping_details?: {
                address?: Stripe.Address;
              };
            }
          ).shipping_details?.address ?? null,
        total: (session.amount_total ?? 0) / 100,

        status: "paid",
      })
      .select()
      .single();

    if (orderError || !order) {
      console.error("Order error:", orderError);

      return new Response("Order error", { status: 500 });
    }

    // =========================
    // CREAR ITEMS
    // =========================

    const orderItems = cartItems.map((item) => ({
      order_id: order.id,

      product_id: item.product.id,

      product_name: item.product.name,

      image: item.product.images?.[0] ?? null,

      quantity: item.quantity,

      unit_price: item.unitPrice,

      size: item.size ?? null,
      version: item.version ?? null,
      length: item.length ?? null,

      customizations: item.customizations ?? [],
    }));

    const { error: itemsError } = await supabaseAdmin
      .from("order_items")
      .insert(orderItems);

    if (itemsError) {
      console.error("Items error:", itemsError);

      return new Response("Items error", { status: 500 });
    }

    // =========================
    // EMAIL CLIENTE
    // =========================

    try {
      await resend.emails.send({
        from: "FutKits <onboarding@resend.dev>",

        to: session.customer_details?.email ?? "",

        subject: "Pedido confirmado - FutKits",

        html: `
          <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h1>¡Gracias por tu pedido! ⚽</h1>

            <p>
              Hemos recibido correctamente tu pedido en <strong>FutKits</strong>.
            </p>

            <p>
              Estamos preparando tu envío y pronto recibirás más información.
            </p>

            <p>
              Si tienes cualquier duda, puedes responder directamente a este email.
            </p>

            <br />

            <p>
              Gracias por confiar en FutKits ❤️
            </p>
          </div>
        `,
      });
    } catch (emailError) {
      console.error("Email error:", emailError);
    }
  }

  return new Response("OK", { status: 200 });
}
