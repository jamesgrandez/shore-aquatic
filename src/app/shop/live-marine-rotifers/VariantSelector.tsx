"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Check } from "lucide-react";
import { CartUtils } from "@/lib/cart";
import { ROTIFER_VARIANTS, rotiferCartProduct, type RotiferVariant } from "@/lib/rotiferVariants";

type Gtag = (...args: unknown[]) => void;
const gtag: Gtag = (...args) => {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof g === "function") g(...args);
};

export default function VariantSelector() {
  const [variant, setVariant] = useState<RotiferVariant>(ROTIFER_VARIANTS[2]); // 32 oz
  const [added, setAdded] = useState(false);

  const addToCart = () => {
    const product = rotiferCartProduct(variant);
    CartUtils.add(product);
    gtag("event", "add_to_cart", {
      currency: "USD",
      value: variant.price,
      items: [{
        item_id: variant.sku,
        item_name: "Live Marine Rotifers (L-Type)",
        item_brand: "Shore Aquatic",
        item_category: "Saltwater",
        item_category2: "Live Food",
        item_variant: variant.size,
        price: variant.price,
        quantity: 1,
      }],
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
      {/* Size selector */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white uppercase tracking-wide">Size</h3>
          <span className="text-xs text-slate-500">500–1,000 / mL</span>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {ROTIFER_VARIANTS.map((v) => {
            const active = v.id === variant.id;
            return (
              <button
                key={v.id}
                type="button"
                onClick={() => setVariant(v)}
                aria-pressed={active}
                className={`rounded-xl border px-3 py-3 text-center transition cursor-pointer ${
                  active
                    ? "border-aqua-400 bg-aqua-400/10 text-white"
                    : "border-white/10 bg-white/[0.02] text-slate-300 hover:border-white/20 hover:bg-white/5"
                }`}
              >
                <div className="text-sm font-bold">{v.size}</div>
                <div className="text-xs font-semibold text-aqua-300 mt-0.5">${v.price.toFixed(2)}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{v.ml} · {v.count}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price + CTA */}
      <div className="rounded-xl bg-gradient-to-br from-aqua-400/10 to-cyan-400/5 border border-aqua-400/20 p-5 mb-4">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <div className="text-xs text-slate-400 uppercase tracking-wide">Your selection</div>
            <div className="text-sm text-slate-300 mt-0.5">{variant.size} ({variant.ml})</div>
            <div className="text-xs text-slate-500 mt-1">{variant.count} rotifers · {variant.use}</div>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-white">${variant.price.toFixed(2)}</div>
            <div className="text-[10px] text-emerald-400 uppercase tracking-wide font-semibold">In stock</div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={addToCart}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-coral hover:bg-orange-500 text-white font-bold py-4 transition shadow-lg shadow-coral/20 cursor-pointer"
      >
        {added ? <Check size={18} /> : <ShoppingCart size={18} />}
        {added ? "Added to cart" : "Add to Cart"}
      </button>
      {added && (
        <Link href="/cart" className="mt-2 block text-center text-sm text-aqua-400 hover:underline">
          View cart &amp; check out →
        </Link>
      )}

      <p className="text-xs text-slate-500 text-center mt-3">
        Shipping is chosen at checkout. Orders placed by Tuesday 10am ET ship the same week.
      </p>
    </div>
  );
}
