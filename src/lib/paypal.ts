import "server-only";
import { PayPalOrderDetails } from "@/types/paypal";

// Por defecto, PayPal real. Para pruebas: https://api-m.sandbox.paypal.com
const PAYPAL_API_URL =
  process.env.PAYPAL_API_URL || "https://api-m.paypal.com";

async function getAccessToken(): Promise<string> {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!clientId || !secret) {
    throw new Error("Faltan las credenciales de PayPal en el servidor");
  }

  const res = await fetch(`${PAYPAL_API_URL}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${clientId}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`PayPal rechazó las credenciales (${res.status})`);
  return (await res.json()).access_token;
}

async function paypalFetch(
  path: string,
  init: { method: "GET" | "POST"; body?: unknown; requestId?: string },
): Promise<PayPalOrderDetails> {
  const res = await fetch(`${PAYPAL_API_URL}${path}`, {
    method: init.method,
    headers: {
      Authorization: `Bearer ${await getAccessToken()}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
      // Si se repite la petición, PayPal no cobra dos veces
      ...(init.requestId ? { "PayPal-Request-Id": init.requestId } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    cache: "no-store",
  });
  if (!res.ok) {
    throw new Error(`PayPal ${path} (${res.status}): ${await res.text()}`);
  }
  return res.json();
}

export function crearOrden(total: string, firma: string) {
  return paypalFetch("/v2/checkout/orders", {
    method: "POST",
    body: {
      intent: "CAPTURE",
      purchase_units: [
        { custom_id: firma, amount: { currency_code: "EUR", value: total } },
      ],
    },
  });
}

export function obtenerOrden(orderId: string) {
  return paypalFetch(`/v2/checkout/orders/${encodeURIComponent(orderId)}`, {
    method: "GET",
  });
}

export function cobrarOrden(orderId: string) {
  return paypalFetch(
    `/v2/checkout/orders/${encodeURIComponent(orderId)}/capture`,
    { method: "POST", requestId: `capture-${orderId}` },
  );
}
