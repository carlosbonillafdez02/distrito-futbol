import ProductClient from "@/components/ProductClient"; // Asegúrate de que la ruta cuadra con tus alias
import { supabase } from "@/lib/supabase"; // Asegúrate de que la ruta cuadra con tus alias
import { notFound } from "next/navigation";
import { Product } from "@/types/product";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  // En Next.js 15+, params es una promesa, esto está perfecto
  const { slug } = await params;

  if (!slug) return notFound();

  // 1 SOLA PETICIÓN A SUPABASE. ¡Magia del MVP!
  const { data: product, error } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  // Si hay error (ej: no encuentra el slug) o no hay producto, 404.
  if (error || !product) {
    return notFound();
  }

  // Pasamos solo el producto al cliente
  return <ProductClient product={product as Product} />;
}
