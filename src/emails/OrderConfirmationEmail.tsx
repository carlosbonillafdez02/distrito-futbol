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
import { CartItem } from "@/types/cart";

type Props = {
  customerName: string;
  orderId: number | string;
  total: number;
  items: CartItem[];
};

export default function OrderConfirmationEmail({
  customerName = "Futbolero",
  orderId = "12345",
  total = 0,
  items = [],
}: Props) {
  // Función para formatear o acortar el ID del pedido si es muy largo/feo
  const formattedOrderId =
    String(orderId).length > 8
      ? `#...${String(orderId).slice(-6)}`
      : `#${orderId}`;

  return (
    <Html>
      <Head />
      <Preview>¡Pedido confirmado en Distrito Fútbol! ⚽</Preview>
      <Body style={main}>
        <Container style={container}>
          <Heading style={heading}>¡Gracias por tu compra! ⚽</Heading>

          <Text style={paragraph}>
            Hola <strong>{customerName}</strong>,
          </Text>

          <Text style={paragraph}>
            Hemos recibido tu pedido correctamente bajo la referencia{" "}
            <span style={orderBadge}>{formattedOrderId}</span>. Ya nos hemos
            puesto manos a la obra en nuestros talleres para prepararlo todo con
            el máximo cuidado.
          </Text>

          <Section style={orderSummaryBox}>
            <Text style={summaryTitle}>Resumen de tu pedido</Text>

            <table style={table}>
              <thead>
                <tr style={tableHeaderRow}>
                  <th style={thStyle}>Producto</th>
                  <th style={thStyleCenter}>Cant.</th>
                  <th style={thStyleRight}>Total</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => {
                  const itemTotal = item.price * item.quantity;
                  return (
                    <tr key={index} style={tableRow}>
                      <td style={tdStyle}>
                        <strong>{item.product.name}</strong>
                        <div style={itemDetails}>
                          <span>
                            Talla: <strong>{item.size}</strong>
                          </span>
                          {item.product.version && (
                            <span> • Versión: {item.product.version}</span>
                          )}
                          {item.is_full_kit && (
                            <span style={{ display: "block" }}>
                              Kit completo (camisa + pantalón)
                            </span>
                          )}
                          {item.left_patch && (
                            <span style={{ display: "block" }}>
                              Parche izq: {item.left_patch}
                            </span>
                          )}
                          {item.right_patch && (
                            <span style={{ display: "block" }}>
                              Parche der: {item.right_patch}
                            </span>
                          )}
                          {item.custom_name && item.custom_number && (
                            <div style={customPrint}>
                              Dorsal: {item.custom_name} ({item.custom_number})
                            </div>
                          )}
                        </div>
                      </td>
                      <td style={tdStyleCenter}>{item.quantity}</td>
                      <td style={tdStyleRight}>{itemTotal.toFixed(2)}€</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            <Hr style={innerDivider} />

            <div style={totalContainer}>
              <span style={totalLabel}>Total pagado:</span>
              <span style={totalAmount}>{total.toFixed(2)}€</span>
            </div>
          </Section>

          <Text style={paragraph}>
            Te avisaremos de nuevo por aquí en cuanto el paquete salga hacia su
            destino. Si tienes cualquier consulta sobre tu pedido, puedes
            responder directamente a este correo o escribirnos a{" "}
            <a href="mailto:info@distrito-futbol.com" style={linkStyle}>
              info@distrito-futbol.com
            </a>
            .
          </Text>

          <Text style={paragraph}>
            ¡Gracias por confiar en Distrito Fútbol! ❤️
          </Text>

          <Hr style={divider} />

          <Text style={footer}>
            © {new Date().getFullYear()} Distrito Fútbol. Todos los derechos
            reservados.
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

// Estilos limpios y profesionales
const main = {
  backgroundColor: "#f4f5f7",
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
  fontSize: "26px",
  fontWeight: "800",
  color: "#0f172a",
  textAlign: "center" as const,
  marginBottom: "24px",
};

const paragraph = {
  color: "#4b5563",
  fontSize: "15px",
  lineHeight: "24px",
  marginBottom: "16px",
};

const orderBadge = {
  backgroundColor: "#f1f5f9",
  color: "#0f172a",
  padding: "2px 8px",
  borderRadius: "6px",
  fontSize: "14px",
  fontWeight: "700",
};

const orderSummaryBox = {
  backgroundColor: "#f8fafc",
  padding: "20px",
  borderRadius: "12px",
  border: "1px solid #e2e8f0",
  marginTop: "24px",
  marginBottom: "24px",
};

const summaryTitle = {
  fontSize: "16px",
  fontWeight: "700",
  color: "#0f172a",
  marginBottom: "16px",
  marginTop: "0",
};

const table = {
  width: "100%",
  borderCollapse: "collapse" as const,
};

const tableHeaderRow = {
  borderBottom: "2px solid #e2e8f0",
};

const thStyle = {
  textAlign: "left" as const,
  paddingBottom: "8px",
  fontSize: "13px",
  color: "#64748b",
  fontWeight: "600",
};

const thStyleCenter = {
  textAlign: "center" as const,
  paddingBottom: "8px",
  fontSize: "13px",
  color: "#64748b",
  fontWeight: "600",
};

const thStyleRight = {
  textAlign: "right" as const,
  paddingBottom: "8px",
  fontSize: "13px",
  color: "#64748b",
  fontWeight: "600",
};

const tableRow = {
  borderBottom: "1px solid #e2e8f0",
};

const tdStyle = {
  padding: "12px 0",
  fontSize: "14px",
  color: "#1e293b",
  verticalAlign: "top" as const,
};

const tdStyleCenter = {
  padding: "12px 0",
  fontSize: "14px",
  color: "#1e293b",
  textAlign: "center" as const,
  verticalAlign: "top" as const,
};

const tdStyleRight = {
  padding: "12px 0",
  fontSize: "14px",
  color: "#1e293b",
  textAlign: "right" as const,
  fontWeight: "600",
  verticalAlign: "top" as const,
};

const itemDetails = {
  fontSize: "12px",
  color: "#64748b",
  marginTop: "4px",
  lineHeight: "18px",
};

const customPrint = {
  color: "#0f172a",
  fontWeight: "650",
  marginTop: "2px",
};

const innerDivider = {
  borderColor: "#cbd5e1",
  margin: "16px 0",
};

const totalContainer = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const totalLabel = {
  fontSize: "16px",
  fontWeight: "700",
  color: "#0f172a",
};

const totalAmount = {
  fontSize: "18px",
  fontWeight: "800",
  color: "#0f172a",
  float: "right" as const,
};

const linkStyle = {
  color: "#ef4444",
  textDecoration: "underline",
  fontWeight: "600",
};

const divider = {
  borderColor: "#e5e7eb",
  margin: "24px 0",
};

const footer = {
  marginTop: "16px",
  color: "#9ca3af",
  fontSize: "13px",
  textAlign: "center" as const,
};
