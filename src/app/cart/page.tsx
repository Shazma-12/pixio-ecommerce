"use client";

import Link from "next/link";
import { useCart } from "@/components/CartContext";
import ProductImage from "@/components/ProductImage";
import { Minus, Plus, X } from "lucide-react";

export default function CartPage() {
  const { items, setQty, remove, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-24 text-center lg:px-10">
        <p className="font-display text-3xl">Your bag is empty.</p>
        <p className="mt-3 text-sm text-ink/60">
          Nothing added yet — the shop is a good place to start.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block bg-pine px-6 py-3 text-sm font-medium text-linen hover:bg-pine-dark"
        >
          Browse the shop
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-12 lg:px-10">
      <h1 className="font-display text-4xl">Your bag</h1>

      <div className="mt-10 divide-y divide-clay">
        {items.map(({ product, qty }) => (
          <div key={product.slug} className="flex gap-5 py-6">
            <ProductImage
     image={product.image}
     color={product.color}
     accent={product.accent}
     label=""
     className="h-24 w-20 shrink-0"
   />
            <div className="flex flex-1 flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wide text-stone">
                    {product.category}
                  </p>
                  <Link
                    href={`/product/${product.slug}`}
                    className="font-display text-lg hover:text-pine"
                  >
                    {product.name}
                  </Link>
                </div>
                <button
                  onClick={() => remove(product.slug)}
                  aria-label={`Remove ${product.name}`}
                  className="text-ink/40 hover:text-sienna"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-3 border border-clay px-2 py-1">
                  <button
                    aria-label="Decrease quantity"
                    onClick={() => setQty(product.slug, qty - 1)}
                    className="text-ink/60 hover:text-pine"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="font-utility w-4 text-center text-sm">
                    {qty}
                  </span>
                  <button
                    aria-label="Increase quantity"
                    onClick={() => setQty(product.slug, qty + 1)}
                    className="text-ink/60 hover:text-pine"
                  >
                    <Plus size={14} />
                  </button>
                </div>
                <p className="font-utility text-sm">
                  ${(product.price * qty).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col items-end gap-4 border-t border-clay pt-6">
        <div className="flex w-full max-w-xs justify-between text-sm text-ink/70">
          <span>Subtotal</span>
          <span className="font-utility">${subtotal.toFixed(2)}</span>
        </div>
        <p className="w-full max-w-xs text-right text-xs text-ink/50">
          Shipping and taxes calculated at checkout.
        </p>
        <Link
  href="/checkout"
  className="block w-full max-w-xs bg-pine py-3 text-center text-sm font-medium text-linen hover:bg-pine-dark"
>
  Checkout
</Link>
      </div>
    </main>
  );
}