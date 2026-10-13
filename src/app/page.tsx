import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import { supabase } from "@/lib/supabase";
import CatalogClient from "@/components/CatalogClient";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{
    q?: string;
    league?: string;
    team?: string;
    category?: string;
    version?: string;
    gender?: string;
    isWomen?: string;
    page?: string;
  }>;
};

export default async function HomePage({ searchParams }: PageProps) {
  const params = await searchParams;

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

      {/* Pasamos los searchParams directamente como prop limpia desde el servidor */}
      <CatalogClient products={products ?? []} searchParams={params} />

      <Footer />
    </main>
  );
}
