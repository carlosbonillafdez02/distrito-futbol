import Image from "next/image";
import { notFound } from "next/navigation";

import Navbar from "@/src/components/Navbar";
import Footer from "@/src/components/Footer";
import { supabase } from "@/src/lib/supabase";

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  // Obtener ID desde:
  // camiseta-espana-1
  const id = slug.split("-").pop();

  if (!id) {
    notFound();
  }

  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <section className="mx-auto grid max-w-7xl gap-14 px-6 py-16 lg:grid-cols-2">
        {/* GALERÍA */}
        <div className="space-y-4">
          {/* <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111111]">
            <Image
              src={product.images[0]}
              alt={product.name}
              width={1200}
              height={1200}
              className="h-full w-full object-cover"
            />
          </div> */}

          {/* MINIATURAS */}
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((image: string, index: number) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#111111]"
              >
                <Image
                  src={image}
                  alt={product.name}
                  width={300}
                  height={300}
                  className="aspect-square object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* INFO */}
        <div className="flex flex-col justify-center">
          <div className="mb-4 flex flex-wrap gap-2">
            {product.categories.map((category: string, index: number) => (
              <span
                key={index}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/70"
              >
                -{category}- 
              </span>
            ))}
          </div>

          <h1 className="mb-5 text-5xl font-black leading-tight">
            {product.name}
          </h1>

          <p className="mb-8 max-w-xl text-lg leading-relaxed text-white/60">
            {product.description}
          </p>

          <p className="mb-10 text-4xl font-black">{product.price}€</p>

          {/* TALLAS */}
          <div className="mb-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/50">
              Talla
            </p>

            <div className="flex gap-3">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  className="rounded-xl border border-white/10 px-5 py-3 transition hover:border-white hover:bg-white hover:text-black"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* BOTONES */}
          <div className="flex flex-col gap-4 sm:flex-row">
            <button className="rounded-2xl bg-white px-8 py-4 font-bold text-black transition hover:opacity-90">
              Añadir al carrito
            </button>

            <button className="rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-bold transition hover:border-white/30 hover:bg-white/10">
              Comprar ahora
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
