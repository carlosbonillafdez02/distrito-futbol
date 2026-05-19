import Footer from "@/src/components/Footer";
import Hero from "@/src/components/Hero";
import Navbar from "@/src/components/Navbar";
import { supabase } from "@/src/lib/supabase";
import CatalogClient from "@/src/components/CatalogClient";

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
      <CatalogClient products={products ?? []} />
      -
      <Footer />
    </main>
  );
}
