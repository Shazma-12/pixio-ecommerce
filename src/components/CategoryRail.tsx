import Link from "next/link";
import Image from "next/image";
import { categories } from "@/lib/products";

const swatches: Record<string, string> = {
  Ceramics: "/products/glass-carafe.jpg",
  Textiles: "/products/wool-lambswool-throw.jpg",
  Kitchen: "/products/olive-wood-board.jpg",
  "Paper Goods": "/products/linen-bound-notebook.jpg",
  Studio: "/products/brass-desk-clip.jpg",
  Lighting: "/products/pillar-candles.jpg",
  "Bath & Body": "/products/bath-towel.jpg",
  Bedding: "/products/waffle-blanket.jpg",
  "Outdoor & Garden": "/products/terracotta-pot.jpg",
  "Home Fragrance": "/products/soy-candle.jpg",
};

export default function CategoryRail() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
      <p className="font-utility text-xs uppercase tracking-[0.25em] text-stone">
        Shop by material
      </p>
      <div className="mt-6 flex gap-4 overflow-x-auto pb-2">
        {categories.map((c) => (
          <Link
            key={c}
            href={`/shop?category=${encodeURIComponent(c)}`}
            className="group flex shrink-0 flex-col items-start gap-3"
          >
            <span className="relative block h-24 w-32 overflow-hidden rounded-sm transition-transform duration-300 group-hover:-translate-y-1">
              <Image
                src={swatches[c]}
                alt={c}
                fill
                sizes="128px"
                className="object-cover"
              />
            </span>
            <span className="font-display text-lg">{c}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}