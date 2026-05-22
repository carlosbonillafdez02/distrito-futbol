import Stripe from "stripe";
import { headers } from "next/headers";

import { stripe } from "@/src/lib/stripe";
import { resend } from "@/src/lib/resend";
import { supabaseAdmin } from "@/src/lib/supabase-admin";

import OrderConfirmationEmail from "@/src/emails/OrderConfirmationEmail";

import { render } from "@react-email/render";
import { StoredCartItem } from "@/src/types/order";

export async function POST(req: Request) {
  const body = await req.text();

  const signature = (await headers()).get("stripe-signature");

  if (!signature) {
    return new Response("No signature", {
      status: 400,
    });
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

    return new Response("Webhook Error", {
      status: 400,
    });
  }

  // =====================================
  // CHECKOUT COMPLETADO
  // =====================================

  if (event.type === "checkout.session.completed") {
    try {
      const session = event.data.object as Stripe.Checkout.Session;

      // =====================================
      // ORDER ID
      // =====================================

      const orderId = Number(session.metadata?.order_id);

      if (!orderId) {
        return new Response("No order id", {
          status: 400,
        });
      }

      // =====================================
      // RECUPERAR SESIÓN COMPLETA
      // =====================================

      const fullSession = await stripe.checkout.sessions.retrieve(session.id);

      // =====================================
      // SHIPPING ADDRESS
      // =====================================

      const shippingAddress = fullSession.customer_details?.address ?? null;

      // =====================================
      // ACTUALIZAR PEDIDO
      // =====================================

      const { error: updateError } = await supabaseAdmin
        .from("orders")
        .update({
          stripe_session_id: fullSession.id,

          customer_email: fullSession.customer_details?.email ?? null,

          customer_name: fullSession.customer_details?.name ?? null,

          customer_phone: fullSession.customer_details?.phone ?? null,

          shipping_address: shippingAddress,

          status: "paid",
        })
        .eq("id", orderId);

      if (updateError) {
        console.error("Update order error:", updateError);

        return new Response("Update order error", {
          status: 500,
        });
      }

      // =====================================
      // RECUPERAR CHECKOUT SESSION
      // =====================================

      const { data: checkoutSession, error: checkoutError } =
        await supabaseAdmin
          .from("checkout_sessions")
          .select("*")
          .eq("stripe_session_id", fullSession.id)
          .single();

      if (checkoutError || !checkoutSession) {
        console.error("Checkout session fetch error:", checkoutError);

        return new Response("Checkout session error", {
          status: 500,
        });
      }

      // =====================================
      // CREAR ORDER ITEMS
      // =====================================

      const orderItems = (checkoutSession.cart_items as StoredCartItem[]).map(
        (item) => ({
          order_id: orderId,

          product_id: item.product_id,

          product_name: item.product_name,

          image: item.image,

          quantity: item.quantity,

          unit_price: item.unit_price,

          size: item.size,

          version: item.version,

          length: item.length,

          customizations: item.customizations ?? null,
        }),
      );

      const { error: itemsError } = await supabaseAdmin
        .from("order_items")
        .insert(orderItems);

      if (itemsError) {
        console.error("Order items error:", itemsError);

        return new Response("Order items error", {
          status: 500,
        });
      }

      // =====================================
      // EMAIL CLIENTE
      // =====================================

      try {
        const emailHtml = await render(
          OrderConfirmationEmail({
            customerName: fullSession.customer_details?.name ?? "Cliente",

            orderId,

            total: (fullSession.amount_total ?? 0) / 100,
          }),
        );

        await resend.emails.send({
          from: "FutKits <onboarding@resend.dev>",

          to: fullSession.customer_details?.email ?? "",

          subject: `Pedido #${orderId} confirmado - FutKits`,

          html: emailHtml,
        });
      } catch (emailError) {
        console.error("Email error:", emailError);
      }
    } catch (error) {
      console.error("Webhook process error:", error);

      return new Response("Webhook process error", {
        status: 500,
      });
    }
  }

  return new Response("OK", {
    status: 200,
  });
}
