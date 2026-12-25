"use client";

import { useEffect, useRef } from "react";
import { PayPalButtons, PayPalScriptProvider } from "@paypal/react-paypal-js";

type PayPalButtonProps = {
  /** Crea la orden en el servidor y devuelve su ID */
  createOrder: () => Promise<string>;
  /** El cliente ha aprobado el pago; el cobro lo hace el servidor */
  onApprove: (orderId: string) => Promise<void>;
  onError: (err: unknown) => void;
};

export default function PayPalButton(props: PayPalButtonProps) {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;

  // PayPal se queda con las funciones del primer render. La ref hace que use
  // siempre las actuales aunque cambie el carrito.
  const latest = useRef(props);
  useEffect(() => {
    latest.current = props;
  });

  if (!clientId) {
    return (
      <div className="rounded-md bg-red-50 p-4 text-sm text-red-600">
        Error: Falta configurar NEXT_PUBLIC_PAYPAL_CLIENT_ID en el archivo .env
      </div>
    );
  }

  return (
    <PayPalScriptProvider
      options={{ clientId, currency: "EUR", intent: "capture" }}
    >
      <PayPalButtons
        style={{ layout: "vertical", color: "gold", shape: "rect", label: "pay" }}
        createOrder={() => latest.current.createOrder()}
        onApprove={(data) => latest.current.onApprove(data.orderID)}
        onError={(err) => {
          console.error("Error en el pago de PayPal:", err);
          latest.current.onError(err);
        }}
      />
    </PayPalScriptProvider>
  );
}
