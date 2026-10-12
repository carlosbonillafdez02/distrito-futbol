import { Suspense } from "react";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";
import CatalogClient from "@/components/CatalogClient";

// 🚀 Forzamos renderizado dinámico para que Vercel lea siempre los parámetros de la URL
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { data: products, error } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return (
      <main className="min-h-screen bg-gray-50 p-10 text-brand-navy">
        <h1 className="text-2xl font-bold text-brand-navy">
          Error cargando productos
        </h1>
        <p className="mt-4 text-gray-500">{error.message}</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 text-brand-navy">
      <Navbar />
      <Hero />

      <Suspense
        fallback={
          <div className="py-24 text-center font-medium text-gray-500">
            Cargando catálogo...
          </div>
        }
      >
        <CatalogClient products={products ?? []} />
      </Suspense>

      <Footer />
    </main>
  );
}
