import Image from "next/image";
import Link from "next/link";

import { Product } from "@/src/types/product";
import { generateProductSlug } from "@/src/lib/slug";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const productUrl = `/${generateProductSlug(product.name, product.id)}`;

  return (
    <Link href={productUrl}>
      <article className="group overflow-hidden rounded-2xl border border-white/10 bg-[#111111] transition duration-300 hover:border-white/20 hover:bg-[#161616]">
        <div className="relative aspect-square overflow-hidden bg-[#1a1a1a]">
          <Image
            src={product.images?.[0]}
            alt={product.name}
            width={400}
            height={400}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="space-y-3 p-5">
          <div>
            <h3 className="line-clamp-1 text-lg font-bold text-white">
              {product.name}
            </h3>

            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/55">
              {product.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <p className="text-xl font-black text-white">{product.price}€</p>

            <span className="text-sm font-medium text-white/40 transition group-hover:text-white/70">
              Ver producto →
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
