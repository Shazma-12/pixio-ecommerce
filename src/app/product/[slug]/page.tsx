import { notFound } from "next/navigation";
import { products } from "@/lib/products";
import ProductImage from "@/components/ProductImage";
import AddToBagButton from "./AddToBagButton";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) notFound();

  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <div className="grid gap-12 lg:grid-cols-2">
        <ProductImage
     image={product.image}
     color={product.color}
     accent={product.accent}
     label={product.material}
     className="aspect-[4/5] w-full"
   />

        <div className="lg:pt-6">
          <p className="text-xs uppercase tracking-wide text-stone">
            {product.category}
          </p>
          <h1 className="font-display mt-2 text-4xl">{product.name}</h1>
          <p className="font-utility mt-4 text-xl">${product.price}</p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-ink/70">
            {product.description}
          </p>
          <p className="mt-4 text-xs uppercase tracking-wide text-stone">
            Material — {product.material}
          </p>

          <div className="mt-8">
            <AddToBagButton slug={product.slug} />
          </div>
        </div>
      </div>
    </main>
  );
}