import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-clay bg-cream-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-4 lg:px-10">
        <div>
          <p className="font-display text-2xl">Pixio</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/70">
            Considered goods for a slower kitchen, a quieter desk, a warmer
            room.
          </p>
        </div>

        <div>
          <p className="font-utility text-xs uppercase tracking-[0.2em] text-stone">
            Shop
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
            <li><Link href="/shop" className="hover:text-pine">All Products</Link></li>
            <li><Link href="/shop?category=Ceramics" className="hover:text-pine">Ceramics</Link></li>
            <li><Link href="/shop?category=Textiles" className="hover:text-pine">Textiles</Link></li>
            <li><Link href="/shop?category=Kitchen" className="hover:text-pine">Kitchen</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-utility text-xs uppercase tracking-[0.2em] text-stone">
            Studio
          </p>
          <ul className="mt-4 space-y-2 text-sm text-ink/70">
            <li><Link href="#" className="hover:text-pine">About</Link></li>
            <li><Link href="#" className="hover:text-pine">Makers</Link></li>
            <li><Link href="#" className="hover:text-pine">Journal</Link></li>
            <li><Link href="#" className="hover:text-pine">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-utility text-xs uppercase tracking-[0.2em] text-stone">
            Notes from the workshop
          </p>
          <form className="mt-4 flex gap-2">
            <input
              type="email"
              placeholder="Email address"
              className="w-full border-b border-ink/30 bg-transparent py-1.5 text-sm text-ink placeholder:text-ink/40 focus:border-pine focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 text-sm font-medium text-pine hover:text-pine-dark"
            >
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="border-t border-clay px-6 py-5 text-center text-xs text-ink/50 lg:px-10">
        © {new Date().getFullYear()} Pixio Studio. All rights reserved.
      </div>
    </footer>
  );
}