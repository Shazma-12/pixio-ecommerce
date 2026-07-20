import { Suspense } from "react";
import ShopGrid from "./ShopGrid";

export const metadata = { title: "Shop — Pixio" };

export default function ShopPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
      <p className="font-utility text-xs uppercase tracking-[0.25em] text-sienna">
        The full collection
      </p>
      <h1 className="font-display mt-3 text-4xl">Shop</h1>

      <Suspense fallback={null}>
        <ShopGrid />
      </Suspense>
    </main>
  );
}