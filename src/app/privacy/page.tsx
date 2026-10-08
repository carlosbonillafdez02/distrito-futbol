import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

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
            Para procesar tus pedidos recopilamos únicamente los datos
            estrictamente necesarios: tu nombre, dirección de envío, correo
            electrónico y teléfono de contacto.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">
            2. Uso de la información
          </h2>
          <p>
            Tus datos se utilizan exclusivamente para gestionar la preparación,
            personalización y envío de tus prendas, así como para enviarte
            notificaciones sobre el estado de tu pedido.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">
            3. Seguridad y Pagos
          </h2>
          <p>
            No almacenamos tus datos de pago ni tarjetas bancarias. Todas las
            transacciones se realizan a través de pasarelas de pago seguras como
            PayPal.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">4. Tus Derechos</h2>
          <p>
            Puedes solicitar en cualquier momento el acceso, modificación o
            eliminación de tus datos personales ponértote en contacto con
            nosotros a través de nuestro correo electrónico de soporte.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
