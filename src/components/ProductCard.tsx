import Image from "next/image";
import Link from "next/link";

import { Product } from "@/src/types/product";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const productUrl = `/${product.slug}`;

  return (
    <Link href={productUrl} className="group block w-full max-w-sm">
      <article
        className="
          overflow-hidden
          rounded-3xl
          border
          border-gray-200
          bg-white
          shadow-sm
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-2xl
          hover:border-gray-300
        "
      >
        {/* IMAGE */}
        <div className="relative aspect-square overflow-hidden bg-gray-100">
          <Image
            src={product.images?.[0]}
            alt={product.name}
            width={700}
            height={700}
            className="
              h-full
              w-full
              object-cover
              transition-transform
              duration-500
              group-hover:scale-105
            "
          />
        </div>

        {/* CONTENT */}
        <div className="flex flex-col gap-4 p-5">
          <div>
            <h3
              className="
                line-clamp-1
                text-lg
                font-semibold
                text-gray-900
              "
            >
              {product.name}
            </h3>

            <p
              className="
                mt-2
                line-clamp-2
                text-sm
                leading-relaxed
                text-gray-500
              "
            >
              {product.description}
            </p>
          </div>

          {/* FOOTER */}
          <div className="flex items-center justify-between">
            {/*  SOLUCIONAR EL VER EL PRECIO 
            <p
              className="
                text-2xl
                font-bold
                tracking-tight
                text-gray-900
              "
            >
              {product.price}€
            </p> */}

            <span
              className="
                rounded-full
                bg-black
                px-4
                py-2
                text-sm
                font-medium
                text-white
                transition
                group-hover:bg-gray-800
              "
            >
              Ver producto
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
