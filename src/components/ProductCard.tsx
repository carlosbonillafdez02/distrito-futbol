import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const productUrl = `/${product.slug}`;

  // Asegurarnos de que siempre sea un array válido
  const images = product.images || [];
  const hasMultipleImages = images.length > 1;

  // Lógica de descuento
  const discount = product.discount || 0;
  const hasDiscount = discount > 0;

  // Cálculo del precio final rebajado
  const finalPrice = hasDiscount
    ? product.price - (product.price * discount) / 100
    : product.price;

  return (
    <Link href={productUrl} className="group block w-full max-w-sm">
      <article
        className="
          relative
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
          hover:border-brand-navy/30
        "
      >
        {/* ETIQUETA DE DESCUENTO FLOTANTE */}
        {hasDiscount && (
          <div className="absolute top-3 left-3 z-20 rounded-full bg-red-600 px-3 py-1 text-xs font-black tracking-wider text-white shadow-md">
            -{discount}%
          </div>
        )}

        <div className="relative aspect-square overflow-hidden bg-gray-100">
          {images.length > 0 ? (
            <>
              {/* Imagen principal */}
              <Image
                src={images[0]}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={`
                  object-cover
                  transition-all
                  duration-500
                  group-hover:scale-105
                  ${hasMultipleImages ? "group-hover:opacity-0" : ""}
                `}
              />

              {/* Imagen secundaria */}
              {hasMultipleImages && (
                <Image
                  src={images[1]}
                  alt={`${product.name} vista alternativa`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="
                    absolute inset-0 
                    object-cover 
                    opacity-0 
                    transition-all 
                    duration-500 
                    group-hover:scale-105 
                    group-hover:opacity-100
                  "
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-200 text-gray-400">
              Sin imagen
            </div>
          )}
        </div>

        {/* CONTENIDO */}
        <div className="flex flex-col gap-3 p-4 sm:p-5">
          <div>
            <h3 className="line-clamp-1 text-base sm:text-lg font-semibold text-brand-navy">
              {product.name}
            </h3>

            <p className="mt-1 line-clamp-2 text-xs sm:text-sm leading-relaxed text-gray-500">
              {product.description}
            </p>
          </div>

          {/* ETIQUETAS INFORMATIVAS (NUEVO) */}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {/* Tipo de prenda (si no es camiseta genérica, o se puede mostrar siempre para mayor claridad) */}
            {product.product_type && (
              <span className="rounded-md bg-gray-100 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-gray-700">
                {product.product_type}
              </span>
            )}

            {/* Audiencia (Adulto, Niño, Mujer) */}
            {product.audience && (
              <span className="rounded-md bg-brand-navy/5 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-brand-navy">
                {product.audience}
              </span>
            )}

            {/* Versión (Fan / Player) */}
            {product.version && (
              <span className="rounded-md border border-brand-gold/40 bg-brand-gold/10 px-2 py-0.5 text-[10px] sm:text-xs font-bold text-brand-navy">
                {product.version === "Player" ? "Player Version" : "Fan Version"}
              </span>
            )}
          </div>

          {/* FOOTER (Precios y Botón) */}
          <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-100">
            <div className="flex flex-col">
              {hasDiscount ? (
                <div className="flex items-baseline gap-1.5">
                  <p className="text-xl sm:text-2xl font-black tracking-tight text-red-600">
                    {finalPrice.toFixed(2).replace(".", ",")}€
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-gray-400 line-through">
                    {Number(product.price).toFixed(2).replace(".", ",")}€
                  </p>
                </div>
              ) : (
                <p className="text-xl sm:text-2xl font-bold tracking-tight text-brand-navy">
                  {Number(product.price).toFixed(2).replace(".", ",")}€
                </p>
              )}
            </div>

            <span
              className="
                rounded-full
                bg-brand-navy
                px-3
                py-1.5
                sm:px-4
                sm:py-2
                text-xs
                sm:text-sm
                font-medium
                text-white
                transition
                group-hover:bg-brand-navy-light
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
