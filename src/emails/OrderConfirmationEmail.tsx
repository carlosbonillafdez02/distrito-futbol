import {
  Body,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

type Props = {
  customerName: string;
  orderId: number | string;
  total: number;
};

export default function OrderConfirmationEmail({
  customerName = "Futbolero",
  orderId = "12345",
  total = 0,
}: Props) {
  return (
    <Html>
      <Head />
      <Preview>Tu pedido en Distrito Fútbol ha sido confirmado ⚽</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>
            ¡Gracias por tu compra en Distrito Fútbol! ⚽
          </Heading>

          <Text style={paragraph}>Hola {customerName},</Text>

          <Text style={paragraph}>
            Hemos recibido correctamente tu pedido y ya estamos preparándolo
            para que puedas lucir tu nueva camiseta lo antes posible.
          </Text>

          <Section style={orderSummary}>
            <Text style={orderText}>
              <strong>Pedido:</strong> #{orderId}
            </Text>
            <Text style={orderText}>
              <strong>Total:</strong> {total.toFixed(2)}€
            </Text>
          </Section>

          <Hr style={divider} />

          <Text style={paragraph}>
            Si tienes cualquier duda sobre tu envío o tu pedido, estaremos
            encantados de ayudarte en cualquier momento.
          </Text>

          <Text style={paragraph}>Gracias por apoyar a Distrito Fútbol ❤️</Text>

          <Text style={footer}>
            © {new Date().getFullYear()} Distrito Fútbol. Todos los derechos reservados.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

// Estilos extraídos para limpiar el componente
const main = {
  backgroundColor: "#f9fafb",
  fontFamily: "Arial, sans-serif",
  padding: "40px 0",
};

const container = {
  backgroundColor: "#ffffff",
  borderRadius: "16px",
  padding: "40px",
  maxWidth: "600px",
  margin: "0 auto",
  border: "1px solid #e5e7eb",
};

const heading = {
  fontSize: "28px",
  fontWeight: "700",
  color: "#111827",
  textAlign: "center" as const,
  marginBottom: "24px",
};

const paragraph = {
  color: "#4b5563",
  fontSize: "16px",
  lineHeight: "26px",
  marginBottom: "16px",
};

const orderSummary = {
  backgroundColor: "#f3f4f6",
  padding: "24px",
  borderRadius: "12px",
  marginTop: "24px",
  marginBottom: "24px",
};

const orderText = {
  margin: "8px 0",
  fontSize: "16px",
  color: "#111827",
};

const divider = {
  borderColor: "#e5e7eb",
  margin: "32px 0",
};

const footer = {
  marginTop: "32px",
  color: "#9ca3af",
  fontSize: "14px",
  textAlign: "center" as const,
};
