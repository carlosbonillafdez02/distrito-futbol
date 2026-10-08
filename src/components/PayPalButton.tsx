"use client";

import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { PayPalOrderDetails } from "@/types/paypal";

type PayPalButtonProps = {
  amount: number;
  onSuccess: (details: PayPalOrderDetails) => void;
  onError?: (err: Record<string, unknown> | Error) => void;
};

export default function PayPalButton({
  amount,
  onSuccess,
  onError,
}: PayPalButtonProps) {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  if (!clientId) {
    return (
      <div className="rounded-md bg-red-50 p-4 text-sm text-red-600">
        Error: Falta configurar NEXT_PUBLIC_PAYPAL_CLIENT_ID en el archivo .env
      </div>
    );
  }

  return (
    <PayPalScriptProvider
      options={{
        clientId: clientId,
        currency: "EUR",
        intent: "capture",
      }}
    >
      <PayPalButtons
        style={{
          layout: "vertical",
          color: "gold", // Ajustado para encajar con brand-gold (colores nativos soportados: gold, blue, silver, white, black)
          shape: "rect",
          label: "pay",
        }}
        createOrder={(data, actions) => {
          return actions.order.create({
            intent: "CAPTURE",
            purchase_units: [
              {
                amount: {
                  currency_code: "EUR",
                  value: amount.toFixed(2),
                },
              },
            ],
          });
        }}
        onApprove={async (data, actions) => {
          if (!actions.order) return;
          const details =
            (await actions.order.capture()) as unknown as PayPalOrderDetails;
          onSuccess(details);
        }}
        onError={(err) => {
          console.error("Error en el pago de PayPal:", err);
          if (onError) onError(err as Record<string, unknown>);
        }}
      />
    </PayPalScriptProvider>
  );
}
