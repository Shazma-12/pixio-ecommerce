import Link from "next/link";
import ProductImage from "./ProductImage";

export default function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-16 pt-10 lg:px-10 lg:pt-16">
      <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-6">
          <span className="font-utility inline-block rounded-full bg-sienna/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-sienna">
  Autumn restock — 08 pieces
</span>
          <h1 className="font-display mt-4 text-[13vw] leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Objects that
            <br />
            earn their shelf.
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/70">
            Pixio sources small runs of ceramics, textiles, and tools from
            makers who still sign their own work. Nothing arrives twice the
            same.
          </p>
          <div className="mt-8 flex items-center gap-6">
            <Link
              href="/shop"
              className="bg-pine px-6 py-3 text-sm font-medium text-linen transition-colors hover:bg-pine-dark"
            >
              Shop the restock
            </Link>
            <Link
              href="#story"
              className="text-sm font-medium text-ink/70 underline decoration-ink/30 underline-offset-4 hover:text-pine"
            >
              Read the story
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-6">
  <ProductImage
    image="/products/kiln-stoneware-jug.avif"
    color="#c7b9a3"
    accent="#8a6f4c"
    label="Stoneware"
    className="col-span-2 aspect-[16/10]"
  />
  <ProductImage
    image="/products/wool-lambswool-throw.jpg"
    color="#d9cdb8"
    accent="#2f4f3d"
    label="Lambswool"
    className="aspect-square"
  />
  <ProductImage
    image="/products/cast-iron-trivet.jpg"
    color="#4b4640"
    accent="#c1613c"
    label="Cast iron"
    className="aspect-square"
  />
</div>
      </div>
    </section>
  );
}