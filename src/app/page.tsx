import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import CategoryRail from "@/components/CategoryRail";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import Link from "next/link";

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <main>
      <Hero />
      <Marquee />
      <CategoryRail />

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="flex items-end justify-between">
          <h2 className="font-display text-3xl">Recently restocked</h2>
          <Link
            href="/shop"
            className="text-sm font-medium text-ink/70 underline decoration-ink/30 underline-offset-4 hover:text-pine"
          >
            View all
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      <section
        id="story"
        className="mx-auto max-w-7xl px-6 py-20 lg:px-10"
      >
        <div className="grid gap-10 border-t border-clay pt-14 lg:grid-cols-12">
          <p className="font-utility text-xs uppercase tracking-[0.25em] text-sienna lg:col-span-3">
            Why Pixio
          </p>
          <p className="font-display text-2xl leading-snug lg:col-span-7 lg:text-3xl">
            We work with fourteen small workshops across three countries.
            Every piece is made before it&apos;s sold — not the other way
            around — which means restocks are small, and some pieces never
            come back.
          </p>
        </div>
      </section>
    </main>
  );
}