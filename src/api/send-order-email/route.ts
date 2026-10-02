import { NextResponse } from "next/server";
import { resend } from "@/lib/resend";
import OrderConfirmationEmail from "@/emails/OrderConfirmationEmail";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, customerName, orderId, total } = body;

    // EL TRUCO PARA PROBAR:
    // Si estás en local (desarrollo), fuerza el envío a tu correo real para burlar
    // la restricción del tier gratuito de Resend y del correo falso de PayPal.
    // Si estás en producción, usa el correo del cliente.
    const sendTo =
      process.env.NODE_ENV === "development"
        ? "carlosbonillafdez02@gmail.com" // <-- Pon aquí tu email
        : email;

    const data = await resend.emails.send({
      from: "Futkits <onboarding@resend.dev>", // Cambia esto por tu dominio cuando lo verifiques (ej: pedidos@distritofutbol.com)
      to: sendTo,
      subject: `Confirmación de tu pedido #${orderId} - Futkits`,
      react: OrderConfirmationEmail({ customerName, orderId, total }),
    });

    if (data.error) {
      return NextResponse.json({ error: data.error }, { status: 400 });
    }

    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 },
    );
  }
}
