import { NextResponse } from "next/server";

import { stripe } from "@/src/lib/stripe";

type CartItem = {
  quantity: number;
  unitPrice: number;
  size?: string;
  version?: string;
  length?: string;
  customizations?: { label: string; value: string }[];
  product: {
    name: string;
    images?: string[];
  };
};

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

    // =========================
    // STRIPE LINE ITEMS
    // =========================

    const line_items = cartItems.map((item: CartItem) => ({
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
            item.length && `Largo: ${item.length}`,
            ...(item.customizations ?? []).map((c) => `${c.label}: ${c.value}`),
          ]
            .filter(Boolean)
            .join(" | "),
        },
      },
    }));

    // =========================
    // CREATE SESSION
    // =========================

    const session = await stripe.checkout.sessions.create({
      mode: "payment",

      line_items,

      metadata: {
        cart: JSON.stringify(cartItems),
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

    return NextResponse.json({
      url: session.url,
    });
  } catch (error) {
    console.log(error);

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
