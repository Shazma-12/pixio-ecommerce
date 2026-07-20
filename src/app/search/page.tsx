"use client";

import { useState } from "react";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default function SearchPage() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const results = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q)
      )
    : [];

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <p className="font-utility text-xs uppercase tracking-[0.25em] text-sienna">
        Find something
      </p>
      <h1 className="font-display mt-3 text-4xl">Search</h1>

      <input
        autoFocus
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search by product, material, or category..."
        className="mt-8 w-full max-w-xl border-b border-ink/30 bg-transparent py-3 text-lg placeholder:text-ink/40 focus:border-pine focus:outline-none"
      />

      {q === "" ? (
        <p className="mt-10 text-sm text-ink/60">
          Try &ldquo;ceramic&rdquo;, &ldquo;linen&rdquo;, or &ldquo;kitchen&rdquo;.
        </p>
      ) : results.length === 0 ? (
        <p className="mt-10 text-sm text-ink/60">
          Nothing matches &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </main>
  );
}