"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { products, categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function ShopGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const active = searchParams.get("category");

  const filtered = active
    ? products.filter((p) => p.category === active)
    : products;

  const setCategory = (c: string | null) => {
    router.push(c ? `/shop?category=${encodeURIComponent(c)}` : "/shop");
  };

  return (
    <div>
      <div className="mt-8 flex flex-wrap gap-2">
        <button
          onClick={() => setCategory(null)}
          className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors ${
            !active
              ? "border-pine bg-pine text-linen"
              : "border-ink/20 text-ink/70 hover:border-pine hover:text-pine"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`rounded-full border px-4 py-1.5 text-xs uppercase tracking-wide transition-colors ${
              active === c
                ? "border-pine bg-pine text-linen"
                : "border-ink/20 text-ink/70 hover:border-pine hover:text-pine"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="mt-16 text-sm text-ink/60">
          Nothing here yet — this material is between restocks.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}