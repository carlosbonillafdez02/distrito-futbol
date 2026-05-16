import Footer from '@/src/components/Footer'
import Hero from '@/src/components/Hero'
import Navbar from '@/src/components/Navbar'
import ProductCard from '@/src/components/ProductCard'
import { supabase } from '@/src/lib/supabase'

export default async function HomePage() {
  const { data: products, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    return (
      <main className="p-10 text-white">
        <h1 className="text-2xl font-bold">
          Error cargando productos
        </h1>

        <p className="mt-4 text-white/60">
          {error.message}
        </p>
      </main>
    )
  }

  return (
    <main>
      <Navbar />

      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/50">
              Catálogo
            </p>

            <h2 className="text-4xl font-bold">
              Best sellers
            </h2>
          </div>
        </div>

        {products?.length === 0 ? (
          <p className="text-white/60">
            No hay productos todavía.
          </p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products?.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  )
}