import ProductClient from "@/src/components/ProductClient";
import { supabase } from "@/src/lib/supabase";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;

  if (!slug) return notFound();

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!product) return notFound();

  const { data: variants } = await supabase
    .from("product_variants")
    .select("*")
    .eq("product_id", Number(product.id));

  const { data: customizations } = await supabase
    .from("product_customizations")
    .select("*")
    .eq("product_id", Number(product.id));

  // console.log("PRODUCT", product);
  // console.log("VARIANTS", variants);
  // console.log("CUSTOMIZATIONS", customizations);

  return (
    <ProductClient
      product={product}
      variants={variants ?? []}
      customizations={customizations ?? []}
    />
  );
}
