import Stripe from "stripe";
import { headers } from "next/headers";

import { stripe } from "@/src/lib/stripe";
import { resend } from "@/src/lib/resend";
import { supabaseAdmin } from "@/src/lib/supabase-admin";

import OrderConfirmationEmail from "@/src/emails/OrderConfirmationEmail";

import { render } from "@react-email/render";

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

      const fullSession = await stripe.checkout.sessions.retrieve(session.id, {
        expand: ["customer"],
      });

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
