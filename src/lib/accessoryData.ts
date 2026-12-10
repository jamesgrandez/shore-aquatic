/**
 * accessoryData.ts — Shore Aquatic's own 3D-printed accessories (Dry Goods → Accessories).
 *
 * Kept out of dryGoodsData.ts so these retail items stay out of the wholesale catalog.
 * wholesalePrice is 0 here and is never shown to customers.
 *
 * Products with `options` sell several Shopify variants from ONE page: each option
 * has its own cart id and SKU (see ACCESSORY_SHOPIFY, used by shopifyCart.ts).
 */
import type { Product } from "./mockData";

const IMG = "/images/accessories/floating-ring";
const RING_HANDLE = "acc-floating-feeding-ring";

export const accessoryProducts: Product[] = [
  {
    id: "acc-floating-feeding-ring",
    name: "Floating Feeding Ring & Moss Grow-Out Basket",
    shortName: "Floating Feeding Ring",
    // Visible in development, hidden on the live site until the Shopify product is
    // Active (checkout fails without it). TO LAUNCH: delete this line.
    hidden: process.env.NODE_ENV === "production",
    description:
      "A floating ring with a vented, mesh-floored basket that hangs below the waterline. Use it as a feeding ring, a moss grow-out basket, a shrimp hide and betta rest spot, or a corral for floating plants.",
    metaDescription:
      "Floating Feeding Ring, $18.99. A floating ring with a vented, mesh-floored basket for feeding, moss, shrimp and floating plants. Made in Florida.",
    category: "Dry Goods",
    subCategory: "Accessories",
    waterType: "Freshwater",
    availability: "AVAILABLE",
    price: 18.99,
    wholesalePrice: 0,
    size: "About 3.9 in (100 mm) across, 2.4 in (60 mm) tall",
    material: "PETG",
    color: "Black",
    imageGradient: "from-slate-800 to-teal-900",
    tags: ["feeding ring", "moss basket", "shrimp hide", "betta", "floating", "3D printed", "accessory"],
    images: [
      `${IMG}/01-main-1-ring.jpg`,
      `${IMG}/02-four-jobs.jpg`,
      `${IMG}/03-features.jpg`,
      `${IMG}/04-dimensions.jpg`,
      `${IMG}/05-in-tank.jpg`,
      `${IMG}/06-clear-feeding-spot.jpg`,
      `${IMG}/07-tanks-and-ponds.jpg`,
      `${IMG}/08-options.jpg`,
      `${IMG}/09-moss-grow-out-photo.jpg`,
      `${IMG}/10-side-vents-photo.jpg`,
    ],
    imageAlts: {
      [`${IMG}/01-main-1-ring.jpg`]: "Black floating feeding ring with a vented basket and arched opening, on white",
      [`${IMG}/01-main-2-rings.jpg`]: "Two black floating feeding rings, on white",
      [`${IMG}/01-main-ring-with-moss.jpg`]: "Black floating feeding ring beside a tray of live green moss, on white",
      [`${IMG}/02-four-jobs.jpg`]: "Four uses: feeding ring, moss grow-out, shrimp hide and betta rest, floating plant corral",
      [`${IMG}/03-features.jpg`]: "Feature callouts: flared rim, open top, vented sides, arched openings and mesh floor",
      [`${IMG}/04-dimensions.jpg`]: "Size diagram: 3.9 inches (100 mm) across and 2.4 inches (60 mm) tall",
      [`${IMG}/05-in-tank.jpg`]: "Black floating feeding ring sitting at the waterline of a planted aquarium",
      [`${IMG}/06-clear-feeding-spot.jpg`]: "Floating ring keeping a clear spot in a tank with duckweed on the surface",
      [`${IMG}/07-tanks-and-ponds.jpg`]: "Floating ring surrounded by red root floaters on the water surface",
      [`${IMG}/08-options.jpg`]: "Option comparison: 1 ring, 2 rings, or 1 ring plus live moss",
      [`${IMG}/09-moss-grow-out-photo.jpg`]: "Black floating feeding ring with moss growing in the basket, top view in an aquarium",
      [`${IMG}/10-side-vents-photo.jpg`]: "Side view of the floating ring with light shining through the vented basket",
    },
    options: [
      { label: "1 Ring", id: "acc-floating-feeding-ring-1", sku: "SA-WEB-FLOATRING-1", price: 18.99, image: `${IMG}/01-main-1-ring.jpg` },
      { label: "2 Rings", id: "acc-floating-feeding-ring-2", sku: "SA-WEB-FLOATRING-2", price: 27.99, image: `${IMG}/01-main-2-rings.jpg` },
      { label: "1 Ring + Live Moss", id: "acc-floating-feeding-ring-moss", sku: "SA-WEB-FLOATRING-MOSS", price: 24.99, image: `${IMG}/01-main-ring-with-moss.jpg`, live: true },
    ],
    pairsWith: ["plant-mjamop", "plant-mchmop", "plant-mrerop"],
    shopify: { handle: RING_HANDLE, sku: "SA-WEB-FLOATRING-1" },
    addedAt: "2026-12-10",
    badge: "NEW",
  },
];

/** Cart id → Shopify handle + SKU, for every option (and the base product id). */
export const ACCESSORY_SHOPIFY: Record<string, { handle: string; sku?: string }> = Object.fromEntries(
  accessoryProducts.flatMap((p) => [
    [p.id, p.shopify!] as const,
    ...(p.options ?? []).map((o) => [o.id, { handle: p.shopify!.handle, sku: o.sku }] as const),
  ])
);
