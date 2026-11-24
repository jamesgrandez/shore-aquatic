/**
 * Live Marine Rotifers — one cart line per size, each mapped to its Shopify
 * variant (product handle "live-marine-rotifers", picked by SKU at checkout).
 * Prices must match the Shopify variants; shipping is chosen at checkout.
 */
import type { Product } from "./mockData";

export const ROTIFER_HANDLE = "live-marine-rotifers";

export const ROTIFER_VARIANTS = [
  { size: "4 oz",     id: "live-marine-rotifers-4oz",  sku: "ROT-LIVE-4OZ",  price: 19.99,  ml: "118 mL", count: "~60k – 120k",   use: "Single feeding / test pack" },
  { size: "16 oz",    id: "live-marine-rotifers-16oz", sku: "ROT-LIVE-16OZ", price: 39.99,  ml: "473 mL", count: "~240k – 470k",  use: "Small clownfish breeder" },
  { size: "32 oz",    id: "live-marine-rotifers-32oz", sku: "ROT-LIVE-32OZ", price: 59.99,  ml: "946 mL", count: "~470k – 950k",  use: "Mid-sized breeder" },
  { size: "1 Gallon", id: "live-marine-rotifers-1gal", sku: "ROT-LIVE-1GAL", price: 124.99, ml: "3.8 L",  count: "~1.9M – 3.8M",  use: "Hatchery / serious breeder" },
] as const;

export type RotiferVariant = (typeof ROTIFER_VARIANTS)[number];

/** Shopify checkout mapping for each size's cart id. */
export const ROTIFER_SHOPIFY: Record<string, { handle: string; sku: string }> = Object.fromEntries(
  ROTIFER_VARIANTS.map((v) => [v.id, { handle: ROTIFER_HANDLE, sku: v.sku }])
);

/** Cart item for a size (the cart stores id, name, price, category, availability). */
export function rotiferCartProduct(v: RotiferVariant): Product {
  return {
    id: v.id,
    name: `Live Marine Rotifers (L-Type) — ${v.size}`,
    scientificName: "Brachionus plicatilis",
    description: "",
    category: "Saltwater",
    subCategory: "Live Food",
    waterType: "Saltwater",
    availability: "AVAILABLE",
    price: v.price,
    size: v.size,
    wholesalePrice: 0,
    imageGradient: "from-cyan-900 to-teal-900",
    tags: [],
  };
}
