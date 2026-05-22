import { NextResponse } from "next/server";

import { stripe } from "@/src/lib/stripe";
import { supabaseAdmin } from "@/src/lib/supabase-admin";

import { CartItem } from "@/src/types/cart";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const cartItems = (body as { items: CartItem[] }).items;

    // =====================================
    // VALIDAR CARRITO
    // =====================================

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
    // TOTAL
    // =====================================

    const total = cartItems.reduce(
      (acc, item) => acc + item.unitPrice * item.quantity,
      0,
    );

    // =====================================
    // CREAR ORDER PENDING
    // =====================================

    const { data: order, error: orderError } = await supabaseAdmin
      .from("orders")
      .insert({
        total,
        status: "pending",
      })
      .select()
      .single();

    if (orderError || !order) {
      console.error("Order error:", orderError);

      return NextResponse.json(
        {
          error: "Order error",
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
    // STRIPE SESSION
    // =====================================

    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      line_items,

      metadata: {
        order_id: String(order.id),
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

    const { error: updateError } = await supabaseAdmin
      .from("orders")
      .update({
        stripe_session_id: session.id,
      })
      .eq("id", order.id);

    if (updateError) {
      console.error("Update order error:", updateError);
    }

    // =====================================
    // CREAR CHECKOUT SESSION EN BD
    // =====================================

    const checkoutItems = cartItems.map((item) => ({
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

    const { error: checkoutSessionError } = await supabaseAdmin
      .from("checkout_sessions")
      .insert({
        stripe_session_id: session.id,

        order_id: order.id,

        cart_items: checkoutItems,
      });

    if (checkoutSessionError) {
      console.error("Checkout session error:", checkoutSessionError);
    }

    // =====================================
    // DEVOLVER URL
    // =====================================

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
