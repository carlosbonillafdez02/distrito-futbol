import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { EMAIL_URL } from "@/lib/constants";

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-brand-navy">
      <Navbar />
      <section className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="mb-8 text-4xl font-black tracking-tight text-brand-navy">
          Términos y Condiciones
        </h1>

        <div className="space-y-6 text-sm leading-relaxed text-gray-600">
          <h2 className="text-xl font-bold text-brand-navy">
            1. Condiciones de compra y personalización
          </h2>
          <p>
            Al realizar un pedido en Distrito Fútbol, confirmas que los datos
            proporcionados, así como las tallas, parches y textos de
            personalización (nombres y dorsales), son correctos.
          </p>
          <p>
            <strong>Responsabilidad en la personalización:</strong> Cada
            camiseta se personaliza exactamente con los datos introducidos por
            el cliente en el momento de la compra. Distrito Fútbol no se hace
            responsable ni efectúa reembolsos ni cambios si el cliente comete un
            error tipográfico al escribir su nombre o dorsal (por ejemplo,
            escribir mal una letra o un número), ya que el pedido queda
            registrado fielmente en nuestro sistema e historial de pedidos.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">2. Envíos</h2>
          <p>
            Ofrecemos envío estándar con un tiempo de entrega estimado
            aproximado de tres semanas. Los plazos pueden variar ligeramente en
            épocas de alta demanda (como campañas de Black Friday o Navidades) o
            por cuestiones logísticas ajenas a nuestro control.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">
            3. Cambios y Devoluciones
          </h2>
          <p>
            Solo se aceptarán cambios o devoluciones si el producto recibido
            presenta algún defecto de fábrica, daño evidente o tara en las
            buenas condiciones de la prenda. El producto debe conservar sus
            etiquetas originales y estar sin usar.
          </p>
          <p>
            Al tratarse de artículos personalizados bajo demanda con nombres,
            dorsales o parches específicos, no se admiten devoluciones por error
            de talla por parte del cliente o por equivocaciones en el texto
            introducido al realizar el pedido.
          </p>

          <h2 className="text-xl font-bold text-brand-navy">
            4. Propiedad Intelectual
          </h2>
          <p>
            Todo el contenido de esta web, incluyendo imágenes, logotipos,
            estructura y textos, es propiedad exclusiva de Distrito Fútbol.
            Queda prohibida su reproducción total o parcial sin autorización
            previa.
          </p>

          <p className="mt-8 font-medium">
            Para cualquier duda o consulta sobre estos términos, puedes
            contactarnos directamente a través de{" "}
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
