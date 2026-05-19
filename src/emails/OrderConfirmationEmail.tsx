import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

type Props = {
  customerName: string;
  orderId: number;
  total: number;
};

export default function OrderConfirmationEmail({
  customerName,
  orderId,
  total,
}: Props) {
  return (
    <Html>
      <Head />

      <Preview>Tu pedido en FutKits ha sido confirmado</Preview>

      <Body
        style={{
          backgroundColor: "#f9fafb",
          fontFamily: "Arial, sans-serif",
          padding: "40px 0",
        }}
      >
        <Container
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "16px",
            padding: "40px",
            maxWidth: "600px",
          }}
        >
          <Heading
            style={{
              fontSize: "32px",
              fontWeight: "700",
              color: "#111827",
            }}
          >
            ¡Gracias por confiar en FutKits!
          </Heading>

          <Text
            style={{
              color: "#4b5563",
              fontSize: "16px",
              lineHeight: "26px",
            }}
          >
            Hola {customerName},
          </Text>

          <Text
            style={{
              color: "#4b5563",
              fontSize: "16px",
              lineHeight: "26px",
            }}
          >
            Hemos recibido correctamente tu pedido y ya estamos preparándolo.
          </Text>

          <Section
            style={{
              backgroundColor: "#f3f4f6",
              padding: "20px",
              borderRadius: "12px",
              marginTop: "24px",
            }}
          >
            <Text style={{ margin: 0 }}>
              <strong>Pedido:</strong> #{orderId}
            </Text>

            <Text style={{ margin: "10px 0 0 0" }}>
              <strong>Total:</strong> {total.toFixed(2)}€
            </Text>
          </Section>

          <Text
            style={{
              color: "#4b5563",
              fontSize: "16px",
              lineHeight: "26px",
              marginTop: "30px",
            }}
          >
            Si tienes cualquier duda sobre tu pedido, estaremos encantados de
            ayudarte en cualquier momento.
          </Text>

          <Text
            style={{
              color: "#4b5563",
              fontSize: "16px",
              lineHeight: "26px",
            }}
          >
            Gracias por apoyar FutKits ❤️
          </Text>

          <Text
            style={{
              marginTop: "40px",
              color: "#9ca3af",
              fontSize: "14px",
            }}
          >
            © FutKits
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
