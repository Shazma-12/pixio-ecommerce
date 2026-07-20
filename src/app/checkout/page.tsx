"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/CartContext";
import ProductImage from "@/components/ProductImage";

export default function CheckoutPage() {
  const { items, subtotal, clear } = useCart();
  const [placed, setPlaced] = useState(false);

  const shipping = subtotal > 75 || subtotal === 0 ? 0 : 8;
  const total = subtotal + shipping;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPlaced(true);
    clear();
  };

  if (placed) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center lg:px-10">
        <p className="font-display text-4xl">Order received.</p>
        <p className="mt-4 text-sm text-ink/60">
          This is a demo checkout — no payment was taken and no real order
          was placed. In a live store, a confirmation email would follow.
        </p>
        <Link
          href="/shop"
          className="mt-8 inline-block bg-pine px-6 py-3 text-sm font-medium text-linen hover:bg-pine-dark"
        >
          Continue shopping
        </Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center lg:px-10">
        <p className="font-display text-3xl">Your bag is empty.</p>
        <p className="mt-3 text-sm text-ink/60">
          Add something from the shop before checking out.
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
    <main className="mx-auto max-w-6xl px-6 py-12 lg:px-10">
      <h1 className="font-display text-4xl">Checkout</h1>

      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <form onSubmit={handlePlaceOrder} className="space-y-8">
          <div>
            <p className="font-utility text-xs uppercase tracking-[0.2em] text-stone">
              Contact
            </p>
            <input
              required
              type="email"
              placeholder="Email address"
              className="mt-3 w-full border-b border-ink/30 bg-transparent py-2 text-sm placeholder:text-ink/40 focus:border-pine focus:outline-none"
            />
          </div>

          <div>
            <p className="font-utility text-xs uppercase tracking-[0.2em] text-stone">
              Shipping address
            </p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <input
                required
                type="text"
                placeholder="First name"
                className="border-b border-ink/30 bg-transparent py-2 text-sm placeholder:text-ink/40 focus:border-pine focus:outline-none"
              />
              <input
                required
                type="text"
                placeholder="Last name"
                className="border-b border-ink/30 bg-transparent py-2 text-sm placeholder:text-ink/40 focus:border-pine focus:outline-none"
              />
              <input
                required
                type="text"
                placeholder="Address"
                className="sm:col-span-2 border-b border-ink/30 bg-transparent py-2 text-sm placeholder:text-ink/40 focus:border-pine focus:outline-none"
              />
              <input
                required
                type="text"
                placeholder="City"
                className="border-b border-ink/30 bg-transparent py-2 text-sm placeholder:text-ink/40 focus:border-pine focus:outline-none"
              />
              <input
                required
                type="text"
                placeholder="Postal code"
                className="border-b border-ink/30 bg-transparent py-2 text-sm placeholder:text-ink/40 focus:border-pine focus:outline-none"
              />
            </div>
          </div>

          <div>
            <p className="font-utility text-xs uppercase tracking-[0.2em] text-stone">
              Payment
            </p>
            <div className="mt-3 grid gap-4">
              <input
                required
                type="text"
                placeholder="Card number"
                className="border-b border-ink/30 bg-transparent py-2 text-sm placeholder:text-ink/40 focus:border-pine focus:outline-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  required
                  type="text"
                  placeholder="MM / YY"
                  className="border-b border-ink/30 bg-transparent py-2 text-sm placeholder:text-ink/40 focus:border-pine focus:outline-none"
                />
                <input
                  required
                  type="text"
                  placeholder="CVC"
                  className="border-b border-ink/30 bg-transparent py-2 text-sm placeholder:text-ink/40 focus:border-pine focus:outline-none"
                />
              </div>
            </div>
            <p className="mt-3 text-xs text-ink/50">
              This is a demo form. No real payment is processed.
            </p>
          </div>

          <button
            type="submit"
            className="w-full bg-pine py-3 text-sm font-medium text-linen hover:bg-pine-dark"
          >
            Place order — ${total.toFixed(2)}
          </button>
        </form>

        <div>
          <p className="font-utility text-xs uppercase tracking-[0.2em] text-stone">
            Order summary
          </p>
          <div className="mt-4 divide-y divide-clay">
            {items.map(({ product, qty }) => (
              <div key={product.slug} className="flex gap-4 py-4">
                <ProductImage
                  image={product.image}
                  color={product.color}
                  accent={product.accent}
                  label=""
                  className="h-16 w-14 shrink-0"
                />
                <div className="flex flex-1 items-start justify-between">
                  <div>
                    <p className="text-sm">{product.name}</p>
                    <p className="text-xs text-ink/50">Qty {qty}</p>
                  </div>
                  <p className="font-utility text-sm">
                    ${(product.price * qty).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 space-y-2 border-t border-clay pt-4 text-sm">
            <div className="flex justify-between text-ink/70">
              <span>Subtotal</span>
              <span className="font-utility">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-ink/70">
              <span>Shipping</span>
              <span className="font-utility">
                {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between border-t border-clay pt-2 text-base font-medium">
              <span>Total</span>
              <span className="font-utility">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}