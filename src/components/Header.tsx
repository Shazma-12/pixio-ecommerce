"use client";

import Link from "next/link";
import { Search, ShoppingBag, Menu } from "lucide-react";
import { useState } from "react";
import { useCart } from "./CartContext";
import { categories } from "@/lib/products";

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="bg-pine py-2 text-center">
        <p className="font-utility text-[11px] uppercase tracking-[0.2em] text-linen">
          Free shipping on orders over $75
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-clay bg-linen/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <Link href="/" className="font-display text-2xl tracking-tight">
            Pixio
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {categories.map((c) => (
              <Link
                key={c}
                href={`/shop?category=${encodeURIComponent(c)}`}
                className="text-sm text-ink/80 transition-colors hover:text-pine"
              >
                {c}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/search"
              aria-label="Search"
              className="hidden text-ink/80 transition-colors hover:text-pine sm:block"
            >
              <Search size={19} strokeWidth={1.5} />
            </Link>
            <Link
              href="/cart"
              aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`}
              className="relative text-ink/80 transition-colors hover:text-pine"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />
              {count > 0 && (
                <span className="font-utility absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-sienna text-[9px] text-linen">
                  {count}
                </span>
              )}
            </Link>
            <button
              aria-label="Open menu"
              className="text-ink/80 md:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {open && (
          <nav className="flex flex-col gap-1 border-t border-clay px-6 py-4 md:hidden">
            {categories.map((c) => (
              <Link
                key={c}
                href={`/shop?category=${encodeURIComponent(c)}`}
                className="py-2 text-sm text-ink/80"
                onClick={() => setOpen(false)}
              >
                {c}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}