import Footer from "@/src/components/Footer";
import Hero from "@/src/components/Hero";
import Navbar from "@/src/components/Navbar";
import ProductCard from "@/src/components/ProductCard";
import { supabase } from "@/src/lib/supabase";

export default async function HomePage() {
  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50 p-10">
        <h1 className="text-2xl font-bold text-gray-900">
          Error cargando productos
        </h1>

        <p className="mt-4 text-gray-500">{error.message}</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />

      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-20">
        {/* HEADER */}
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p
              className="
                mb-3
                text-sm
                font-medium
                uppercase
                tracking-[0.25em]
                text-gray-400
              "
            >
              Catálogo
            </p>

            <h2 className="text-4xl font-bold tracking-tight">Best sellers</h2>
          </div>
        </div>

        {/* PRODUCTS */}
        {products?.length === 0 ? (
          <div
            className="
              rounded-3xl
              border
              border-dashed
              border-gray-300
              bg-white
              p-16
              text-center
            "
          >
            <p className="text-gray-500">No hay productos todavía.</p>
          </div>
        ) : (
          <div
            className="
              grid
              grid-cols-1
              gap-8
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
            "
          >
            {products?.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
