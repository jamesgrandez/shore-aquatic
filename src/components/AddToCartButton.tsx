"use client";

import { useState } from "react";
import { ShoppingCart, Check } from "lucide-react";
import type { Product } from "@/lib/mockData";
import { CartUtils } from "@/lib/cart";

/** Small Add to Cart button using the site cart (backorder items become requests at checkout). */
export default function AddToCartButton({ product, className = "" }: { product: Product; className?: string }) {
  const [added, setAdded] = useState(false);
  const disabled = product.availability === "OUT OF SEASON";
  const backorder = product.availability === "BACKORDER";
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => {
        CartUtils.add(product);
        setAdded(true);
        window.setTimeout(() => setAdded(false), 1600);
      }}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold transition-all cursor-pointer disabled:cursor-not-allowed ${
        disabled
          ? "bg-slate-700/50 text-slate-500"
          : backorder
          ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30"
          : "bg-coral text-white shadow-lg shadow-coral/20 hover:bg-orange-500"
      } ${className}`}
    >
      {added ? <Check size={16} /> : <ShoppingCart size={16} />}
      {disabled ? "Out of season" : added ? "Added to cart" : backorder ? "Add to cart (backorder)" : "Add to cart"}
    </button>
  );
}
