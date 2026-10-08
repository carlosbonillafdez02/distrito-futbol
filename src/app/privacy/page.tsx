import Footer from "@/components/Footer";
import Header from "@/components/Navbar";

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 py-24 text-gray-700">
        <h1 className="mb-8 text-3xl font-black text-black">
          Política de Privacidad
        </h1>

        <div className="space-y-6 text-sm leading-relaxed">
          <p>Última actualización: {new Date().toLocaleDateString("es-ES")}</p>

          <h2 className="text-xl font-bold text-black">
            1. Información que recopilamos
          </h2>
          <p>
            En Distrito Fútbol recopilamos la información necesaria para procesar tus
            pedidos y mejorar tu experiencia de compra. Esto incluye tu nombre,
            dirección de envío, correo electrónico y detalles de pago
            (procesados de forma segura a través de nuestra pasarela de pagos).
          </p>

          <h2 className="text-xl font-bold text-black">
            2. Uso de la información
          </h2>
          <p>
            Utilizamos tus datos exclusivamente para gestionar el envío de tus
            camisetas y enviarte actualizaciones sobre el estado de tu pedido.
          </p>

          <h2 className="text-xl font-bold text-black">
            3. Protección de datos
          </h2>
          <p>
            Tus datos están protegidos y no los compartimos con terceros, salvo
            con las agencias de transporte necesarias para entregar tu pedido en
            el plazo estimado de dos semanas.
          </p>

          <h2 className="text-xl font-bold text-black">4. Tus derechos</h2>
          <p>
            Puedes solicitar en cualquier momento el acceso, rectificación o
            eliminación de tus datos personales escribiendo a info@distritofutbol.com.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
