import Footer from "@/components/Footer";
import Header from "@/components/Navbar";

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-6 py-24 text-gray-700">
        <h1 className="mb-8 text-3xl font-black text-black">
          Términos y Condiciones
        </h1>

        <div className="space-y-6 text-sm leading-relaxed">
          <h2 className="text-xl font-bold text-black">
            1. Condiciones de compra
          </h2>
          <p>
            Al realizar un pedido en Distrito Fútbol, confirmas que los datos
            proporcionados son correctos. Nos reservamos el derecho de cancelar
            pedidos en caso de falta de stock o errores en el precio,
            reembolsando siempre el importe íntegro.
          </p>

          <h2 className="text-xl font-bold text-black">2. Envíos</h2>
          <p>
            Ofrecemos un envío estándar con un tiempo de entrega estimado de dos
            semanas. Los plazos pueden variar ligeramente en épocas de alta
            demanda o por cuestiones logísticas de las agencias de transporte.
          </p>

          <h2 className="text-xl font-bold text-black">
            3. Cambios y Devoluciones
          </h2>
          <p>
            Tienes 14 días naturales desde la recepción de tu equipación para
            solicitar una devolución. El producto debe estar en perfectas
            condiciones, con las etiquetas originales y sin usar. Los gastos de
            envío de la devolución corren a cargo del cliente, salvo en caso de
            producto defectuoso.
          </p>

          <h2 className="text-xl font-bold text-black">
            4. Propiedad Intelectual
          </h2>
          <p>
            Todo el contenido de esta web, incluyendo imágenes, logotipos y
            textos, es propiedad de Distrito Fútbol. No está permitido su uso sin
            autorización previa.
          </p>

          <p className="mt-8">
            Para cualquier duda sobre estos términos, contáctanos en
            info@distritofutbol.com.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
