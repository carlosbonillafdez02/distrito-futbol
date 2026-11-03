import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { EMAIL_URL } from "@/lib/constants";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-brand-navy">
      <Navbar />
      <section className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="mb-8 text-4xl font-black tracking-tight text-brand-navy">
          Política de Privacidad
        </h1>

        <div className="space-y-6 text-sm leading-relaxed text-gray-600">
          <p>
            En <strong>Distrito Fútbol</strong> nos tomamos muy en serio la
            protección de tus datos personales. Esta política detalla cómo
            recopilamos, utilizamos y protegemos la información que nos
            proporcionas al navegar y comprar en nuestra plataforma.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">
            1. Información que recopilamos
          </h2>
          <p>
            Para procesar tus pedidos de equipaciones y gestionar las
            personalizaciones de nombres y dorsales, recopilamos únicamente los
            datos estrictamente necesarios: tu nombre, dirección de envío,
            correo electrónico y teléfono de contacto.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">
            2. Uso de la información
          </h2>
          <p>
            Tus datos se utilizan exclusivamente para gestionar la preparación,
            personalización y envío de tus prendas, así como para enviarte
            notificaciones sobre el estado logístico de tu pedido. No
            compartimos tus datos con terceros ajenos al proceso de envío.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">
            3. Seguridad y Pagos
          </h2>
          <p>
            No almacenamos tus datos de pago ni tarjetas bancarias. Todas las
            transacciones y pagos se realizan de forma cifrada y segura a través
            de pasarelas de pago externas como PayPal.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">4. Tus Derechos</h2>
          <p>
            Puedes solicitar en cualquier momento el acceso, modificación o
            eliminación de tus datos personales poniéndote en contacto con
            nosotros a través de{" "}
            <a
              href={EMAIL_URL}
              className="font-semibold text-brand-navy hover:underline"
            >
              nuestro correo electrónico de soporte
            </a>
            .
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
