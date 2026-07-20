"use client";

import Link from "next/link";
import ProductImage from "./ProductImage";
import { Product } from "@/lib/products";
import { useCart } from "./CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <div className="group flex flex-col">
      <Link
        href={`/product/${product.slug}`}
        className="relative block aspect-[4/5] overflow-hidden rounded-sm"
      >
        <ProductImage
  image={product.image}
  color={product.color}
  accent={product.accent}
  label={product.material}
  className="h-full w-full transition-transform duration-500 group-hover:scale-105"
/>
        {product.sale && (
          <span className="price-stamp font-utility absolute left-3 top-3 rounded-full bg-sienna px-2.5 py-1 text-[10px] uppercase tracking-wide text-linen">
            Sale
          </span>
        )}
      </Link>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div>
          <p className="text-xs uppercase tracking-wide text-stone">
            {product.category}
          </p>
          <Link
            href={`/product/${product.slug}`}
            className="font-display text-lg leading-snug hover:text-pine"
          >
            {product.name}
          </Link>
        </div>
        <p className="font-utility whitespace-nowrap text-sm text-ink/80">
          ${product.price}
        </p>
      </div>

      <button
        onClick={() => add(product.slug)}
        className="mt-3 self-start border-b border-ink/30 pb-0.5 text-xs uppercase tracking-[0.15em] text-ink/70 transition-colors hover:border-pine hover:text-pine"
      >
        Add to bag
      </button>
    </div>
  );
}