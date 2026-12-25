# Distrito Fútbol

Tienda online de equipaciones de fútbol personalizables: catálogo, carrito, pago con PayPal y confirmación por correo.

> Proyecto personal, actualmente en pausa. Definí el producto y sus funciones y gestioné la base de datos; el código se ha desarrollado con asistencia de IA.

## Funcionalidades

- Catálogo con buscador, filtros y paginación, sincronizados con la URL.
- Personalización: talla, conjunto completo, parches, nombre y dorsal.
- Descuentos por producto y envío gratis a partir de 5 unidades.
- Carrito persistente en el navegador.
- Pago con PayPal, registro del pedido y correo de confirmación.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Web | Next.js (App Router), React, TypeScript, Tailwind CSS |
| Base de datos | Supabase (PostgreSQL) |
| Pagos | PayPal Orders API |
| Correo | Resend, React Email |
| Despliegue | Vercel |

## Cómo funciona el pago

El navegador nunca decide el precio ni confirma el cobro:

1. El navegador envía qué productos y opciones quiere el cliente, junto al total que ve en pantalla.
2. El servidor calcula el total con los precios de la base de datos, comprueba que coincide y crea la orden en PayPal con una firma (HMAC) del contenido.
3. El cliente aprueba el pago en PayPal.
4. El servidor comprueba la firma y el importe, realiza el cobro y solo entonces guarda el pedido y envía el correo.

El código está en `src/actions/pedidos.ts`, `src/lib/paypal.ts` y `src/lib/precios.ts`.

## Puesta en marcha

Necesitas Node.js 20.9 o superior y un proyecto de Supabase con las tablas `products`, `orders` y `order_items`.

```bash
npm install
npm run dev
```

Crea un archivo `.env.local` con estas variables:

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | URL del proyecto de Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clave pública de Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | Clave privada de Supabase, solo en el servidor |
| `RESEND_API_KEY` | Envío de correos |
| `NEXT_PUBLIC_PAYPAL_CLIENT_ID` | ID de la aplicación de PayPal |
| `PAYPAL_CLIENT_SECRET` | Clave privada de PayPal, solo en el servidor |
| `PAYPAL_API_URL` | Opcional. Para pruebas: `https://api-m.sandbox.paypal.com` |

## Autor

Carlos Bonilla Fernández: [GitHub](https://github.com/carlosbonillafdez02) | [LinkedIn](https://www.linkedin.com/in/carlos-bonilla-dev/)
