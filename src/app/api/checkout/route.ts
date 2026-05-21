import { NextResponse } from "next/server";

import { stripe } from "@/src/lib/stripe";
import { supabaseAdmin } from "@/src/lib/supabase-admin";

import { CartItem } from "@/src/types/cart";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const cartItems = (body as { items: CartItem[] }).items;

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json(
        {
          error: "Carrito vacío",
        },
        {
          status: 400,
        },
      );
    }

    // =====================================
    // GUARDAR CARRITO TEMPORAL
    // =====================================

    const { data: checkoutSession, error: checkoutError } = await supabaseAdmin
      .from("checkout_sessions")
      .insert({
        cart: cartItems,
      })
      .select()
      .single();

    if (checkoutError || !checkoutSession) {
      console.error(checkoutError);

      return NextResponse.json(
        {
          error: "Checkout session error",
        },
        {
          status: 500,
        },
      );
    }

    // =====================================
    // STRIPE LINE ITEMS
    // =====================================

    const line_items = cartItems.map((item) => ({
      quantity: item.quantity,

      price_data: {
        currency: "eur",

        unit_amount: Math.round(item.unitPrice * 100),

        product_data: {
          name: item.product.name,

          images: item.product.images?.[0] ? [item.product.images[0]] : [],

          description: [
            item.size && `Talla: ${item.size}`,
            item.version && `Versión: ${item.version}`,
            item.length && `Longitud: ${item.length}`,

            ...(item.customizations ?? []).map((c) => `${c.label}: ${c.value}`),
          ]
            .filter(Boolean)
            .join(" | "),
        },
      },
    }));

    // =====================================
    // CREAR SESIÓN STRIPE
    // =====================================

    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      line_items,

      metadata: {
        checkout_session_id: String(checkoutSession.id),
      },

      success_url: `${process.env.NEXT_PUBLIC_BASE_URL}/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_BASE_URL}/cart`,

      billing_address_collection: "required",

      shipping_address_collection: {
        allowed_countries: ["ES"],
      },

      phone_number_collection: {
        enabled: true,
      },
    });

    // =====================================
    // GUARDAR STRIPE SESSION ID
    // =====================================

    await supabaseAdmin
      .from("checkout_sessions")
      .update({
        stripe_session_id: session.id,
      })
      .eq("id", checkoutSession.id);

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Stripe error",
      },
      {
        status: 500,
      },
    );
  }
}
