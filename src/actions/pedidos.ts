"use server";

import { createHmac } from "node:crypto";
import OrderConfirmationEmail from "@/emails/OrderConfirmationEmail";
import { AVAILABLE_PATCHES } from "@/lib/constants";
import { cobrarOrden, crearOrden, obtenerOrden } from "@/lib/paypal";
import {
  calcularEnvio,
  calcularPrecioUnitario,
  NO_PATCH_NAME,
} from "@/lib/precios";
import { resend } from "@/lib/resend";
import { supabaseAdmin } from "@/lib/supabase-admin";
import { CartItem, LineaPedido } from "@/types/cart";
import { PayPalOrderDetails } from "@/types/paypal";
import { Product } from "@/types/product";

// Las Server Actions son endpoints públicos: cualquiera puede llamarlas con los
// datos que quiera. Por eso el navegador solo dice QUÉ quiere comprar; los
// precios salen de la base de datos y el pago se comprueba con PayPal.

const ERROR_GENERICO =
  "No se ha podido procesar el pago. Inténtalo de nuevo en unos minutos.";
const ERROR_TRAS_PAGO =
  "Hemos recibido tu pago, pero hubo un error al guardar el pedido. Contáctanos, por favor.";

// Errores cuyo mensaje se puede enseñar al cliente
class ErrorPedido extends Error {}

const texto = (valor: unknown, max: number) =>
  typeof valor === "string" ? valor.trim().slice(0, max) : "";

async function prepararPedido(lineas: LineaPedido[]) {
  if (!Array.isArray(lineas) || lineas.length === 0 || lineas.length > 50) {
    throw new ErrorPedido("El carrito no es válido.");
  }

  const ids = [...new Set(lineas.map((l) => String(l?.product_id)))];
  const { data, error } = await supabaseAdmin
    .from("products")
    .select("*")
    .in("id", ids);
  if (error) throw error;

  const productos = new Map(
    (data as Product[]).map((p) => [String(p.id), p] as const),
  );
  const parches = new Set(AVAILABLE_PATCHES.map((p) => p.name));

  const items: CartItem[] = lineas.map((linea, i) => {
    const product = productos.get(String(linea?.product_id));
    if (!product || product.is_active === false) {
      throw new ErrorPedido("Un producto del carrito ya no está disponible.");
    }
    if (!product.sizes?.includes(linea.size)) {
      throw new ErrorPedido(`Esa talla no está disponible: ${product.name}.`);
    }
    if (
      !Number.isInteger(linea.quantity) ||
      linea.quantity < 1 ||
      linea.quantity > 100
    ) {
      throw new ErrorPedido("La cantidad de un producto no es válida.");
    }
    if (!parches.has(linea.left_patch) || !parches.has(linea.right_patch)) {
      throw new ErrorPedido("Uno de los parches no es válido.");
    }

    const opciones = {
      size: linea.size,
      is_full_kit:
        product.audience === "Niño" ||
        (linea.is_full_kit === true && product.can_be_full_kit !== false),
      left_patch:
        product.has_patches === false ? NO_PATCH_NAME : linea.left_patch,
      right_patch:
        product.has_patches === false ? NO_PATCH_NAME : linea.right_patch,
      custom_name: product.is_customizable ? texto(linea.custom_name, 50) : "",
      custom_number: product.is_customizable
        ? texto(linea.custom_number, 10)
        : "",
    };

    return {
      id: String(i),
      product,
      quantity: linea.quantity,
      price: calcularPrecioUnitario(product, opciones),
      audience: product.audience,
      version: product.version,
      product_type: product.product_type,
      ...opciones,
    };
  });

  const unidades = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const total = (subtotal + calcularEnvio(unidades)).toFixed(2);

  // La firma ata la orden de PayPal a este contenido exacto. Solo el servidor
  // puede generarla, así que una orden creada desde fuera no se acepta.
  const contenido = items.map((item) => [
    item.product.id,
    item.quantity,
    item.size,
    item.is_full_kit,
    item.left_patch,
    item.right_patch,
    item.custom_name,
    item.custom_number,
  ]);
  const secreto = process.env.PAYPAL_CLIENT_SECRET;
  if (!secreto) throw new Error("Falta PAYPAL_CLIENT_SECRET");
  const firma = createHmac("sha256", secreto)
    .update(JSON.stringify([total, contenido]))
    .digest("hex");

  return { items, total, firma };
}

/** Paso 1: calcula el total en el servidor y crea la orden en PayPal. */
export async function iniciarPagoPayPal(
  lineas: LineaPedido[],
  totalMostrado: string,
): Promise<{ success: true; orderId: string } | { success: false; error: string }> {
  try {
    const { total, firma } = await prepararPedido(lineas);
    if (total !== totalMostrado) {
      throw new ErrorPedido(
        "Algún precio ha cambiado. Elimina los productos del carrito y vuelve a añadirlos.",
      );
    }
    const orden = await crearOrden(total, firma);
    return { success: true, orderId: orden.id };
  } catch (error) {
    if (error instanceof ErrorPedido) {
      return { success: false, error: error.message };
    }
    console.error("Error al iniciar el pago:", error);
    return { success: false, error: ERROR_GENERICO };
  }
}

/** Paso 2: comprueba la orden, la cobra y solo entonces guarda el pedido. */
export async function confirmarPagoPayPal(
  orderId: string,
  lineas: LineaPedido[],
  nota?: string,
): Promise<{ success: true } | { success: false; error: string }> {
  let cobrado = false;

  try {
    if (typeof orderId !== "string" || !/^[A-Z0-9]{5,40}$/i.test(orderId)) {
      throw new ErrorPedido("El pago no es válido.");
    }

    const { items, total, firma } = await prepararPedido(lineas);

    let orden = await obtenerOrden(orderId);
    cobrado = orden.status === "COMPLETED";

    const unidad = orden.purchase_units?.[0];
    if (
      unidad?.custom_id !== firma ||
      unidad.amount?.currency_code !== "EUR" ||
      unidad.amount.value !== total
    ) {
      throw new ErrorPedido(
        cobrado
          ? ERROR_TRAS_PAGO
          : "El pago no coincide con el carrito. No se ha cobrado nada.",
      );
    }

    // Si este pago ya tiene pedido, no se guarda otra vez
    const { data: existentes, error: errorBusqueda } = await supabaseAdmin
      .from("orders")
      .select("id")
      .eq("paypal_order_id", orderId)
      .limit(1);
    if (errorBusqueda) throw errorBusqueda;
    if (existentes.length > 0) return { success: true };

    if (!cobrado) orden = await cobrarOrden(orderId);

    const cobro = orden.purchase_units?.[0]?.payments?.captures?.[0];
    if (cobro?.status === "PENDING") {
      console.error("Cobro pendiente de revisión en PayPal:", orderId);
      throw new ErrorPedido(
        "PayPal está revisando tu pago. Contáctanos para confirmar el pedido.",
      );
    }
    if (
      cobro?.status !== "COMPLETED" ||
      cobro.amount?.value !== total ||
      cobro.amount.currency_code !== "EUR"
    ) {
      throw new Error(`Cobro no válido en la orden ${orderId}`);
    }
    cobrado = true;

    await guardarPedido(orden, items, Number(total), texto(nota, 1000));
    return { success: true };
  } catch (error) {
    if (error instanceof ErrorPedido) {
      return { success: false, error: error.message };
    }
    console.error("Error al confirmar el pago:", orderId, error);
    return {
      success: false,
      error: cobrado ? ERROR_TRAS_PAGO : ERROR_GENERICO,
    };
  }
}

async function guardarPedido(
  orden: PayPalOrderDetails,
  items: CartItem[],
  total: number,
  nota: string,
) {
  const { payer } = orden;
  const direccion = orden.purchase_units?.[0]?.shipping?.address;

  const customer_name =
    `${payer?.name?.given_name || ""} ${payer?.name?.surname || ""}`.trim() ||
    "Cliente Anónimo";
  const customer_email = payer?.email_address;
  const shipping_address =
    [
      direccion?.address_line_1,
      direccion?.address_line_2,
      direccion?.admin_area_2,
      direccion?.admin_area_1,
      direccion?.postal_code,
      direccion?.country_code,
    ]
      .filter(Boolean)
      .join(", ") || "Dirección no especificada";

  const { data: pedido, error: errorPedido } = await supabaseAdmin
    .from("orders")
    .insert([
      {
        customer_name,
        customer_email: customer_email || "No especificado",
        customer_phone: null,
        shipping_address,
        total_amount: total,
        status: "pagado_paypal",
        paypal_order_id: orden.id,
        customer_note: nota || null,
      },
    ])
    .select("id")
    .single();
  if (errorPedido) throw errorPedido;

  const { error: errorItems } = await supabaseAdmin.from("order_items").insert(
    items.map((item) => ({
      order_id: pedido.id,
      product_id: item.product.id,
      product_name: item.product.name,
      size: item.size,
      audience: item.audience,
      is_full_kit: item.is_full_kit,
      version: item.version,
      product_type: item.product_type || "Camisetas",
      left_patch: item.left_patch,
      right_patch: item.right_patch,
      custom_name: item.custom_name || null,
      custom_number: item.custom_number || null,
      quantity: item.quantity,
      price_at_time: item.price,
    })),
  );
  if (errorItems) throw errorItems;

  if (!customer_email) return;

  // Si falla el correo, el pedido sigue siendo válido
  try {
    const { error } = await resend.emails.send({
      from: "Distrito Fútbol <info@distrito-futbol.com>",
      to:
        process.env.NODE_ENV === "development"
          ? "carlosbonillafdez02@gmail.com"
          : customer_email,
      subject: "Confirmación de tu pedido de Distrito Fútbol",
      react: OrderConfirmationEmail({
        customerName: customer_name,
        orderId: String(pedido.id),
        total,
        items,
      }),
    });
    if (error) console.error("Resend devolvió un error:", error);
  } catch (error) {
    console.error("Error al enviar el email:", error);
  }
}
