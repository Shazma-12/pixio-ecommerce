"use client";

import { useState } from "react";
import { useCart } from "@/components/CartContext";

export default function AddToBagButton({ slug }: { slug: string }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    add(slug);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <button
      onClick={handleAdd}
      className="bg-pine px-8 py-3 text-sm font-medium text-linen transition-colors hover:bg-pine-dark"
    >
      {added ? "Added to bag" : "Add to bag"}
    </button>
  );
}