"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ShoppingCart, ArrowLeft, Leaf, Sun, Droplets, MapPin, FlaskConical, Move, Zap, CheckCircle2 } from "lucide-react";
import { getProductImage, sizedImage } from "@/lib/imageMap";
import { findProduct, getVariantSiblings } from "@/lib/catalog";
import { findPlantDetail } from "@/lib/plantDetails";
import { CartUtils } from "@/lib/cart";
import AvailabilityBadge from "@/components/AvailabilityBadge";

const CARE_ROWS = [
  { key: "commonName",   label: "Common Name",        icon: Leaf },
  { key: "family",       label: "Family",              icon: FlaskConical },
  { key: "nativeTo",     label: "Native To",           icon: MapPin },
  { key: "lighting",     label: "Lighting",            icon: Sun },
  { key: "requirements", label: "Requirements",        icon: Droplets },
  { key: "growthForm",   label: "Growth Form",         icon: Move },
  { key: "growthRate",   label: "Growth Rate",         icon: Zap },
  { key: "trueAquatic",  label: "True Aquatic",        icon: CheckCircle2 },
  { key: "placement",    label: "Placement in Tank",   icon: Leaf },
  { key: "availableAs",  label: "Available As",        icon: Leaf },
] as const;

/** Local gallery photos go through Next's image optimizer (full files are 150–450 KB). */
const galleryImage = (src: string, width: 256 | 1080) =>
  src.startsWith("/images/accessories/")
    ? `/_next/image?url=${encodeURIComponent(src)}&w=${width}&q=75`
    : sizedImage(src, width === 256 ? 160 : 800);

export default function ProductDetailClient() {
  const params = useParams();
  const router = useRouter();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;

  const product = useMemo(() => (id ? findProduct(id) : undefined), [id]);
  const [optionIndex, setOptionIndex] = useState(0);
  const [added, setAdded] = useState(false);
  const option = product?.options?.[optionIndex];
  const price = option?.price ?? product?.price ?? 0;
  const gallery = product?.images?.length
    ? option
      ? [option.image, ...product.images.slice(1)] // main image follows the chosen option
      : product.images
    : product && getProductImage(product.id)
    ? [getProductImage(product.id)!]
    : [];
  const [activeImage, setActiveImage] = useState(0);
  const imageUrl = gallery[Math.min(activeImage, gallery.length - 1)] ?? null;
  const siblings = product ? getVariantSiblings(product) : [];
  const detail = product?.scientificName ? findPlantDetail(product.scientificName) : null;

  // GA4 for products with options (item_variant = option label)
  const gaEvent = (event: "view_item" | "add_to_cart") => {
    if (!product || !option) return;
    window.gtag?.("event", event, {
      currency: "USD",
      value: option.price,
      items: [{
        item_id: option.sku,
        item_name: product.name,
        item_brand: "Shore Aquatic",
        item_category: product.category,
        item_category2: product.subCategory,
        item_variant: option.label,
        price: option.price,
        quantity: 1,
      }],
    });
  };
  useEffect(() => {
    if (!option) return;
    // gtag.js loads after hydration: wait for it (up to ~6 s) so the first view isn't lost.
    let tries = 0;
    const timer = window.setInterval(() => {
      if (typeof window.gtag === "function") gaEvent("view_item");
      else if (++tries < 20) return;
      window.clearInterval(timer);
    }, 300);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per option viewed
  }, [option?.sku]);

  const addToCart = () => {
    if (!product) return;
    if (option) {
      CartUtils.add({ ...product, id: option.id, name: `${product.shortName ?? product.name} — ${option.label}`, price: option.price });
      gaEvent("add_to_cart");
    } else {
      CartUtils.add(product);
    }
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-400">Product not found.</p>
      </div>
    );
  }

  const isOutOfSeason = product.availability === "OUT OF SEASON";
  const isBackorder = product.availability === "BACKORDER";

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Back button */}
      <button
        onClick={() => router.back()}
        className="mb-8 flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
      >
        <ArrowLeft size={16} />
        Back to shop
      </button>

      <div className="grid lg:grid-cols-2 gap-10 items-start">
        {/* LEFT: Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={`relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br ${product.imageGradient} aspect-square`}>
            {imageUrl ? (
              <img
                src={galleryImage(imageUrl, 1080)}
                alt={product.imageAlts?.[imageUrl] ?? product.name}
                className={`w-full h-full ${product.images?.length ? "object-contain bg-white" : "object-cover"}`}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center opacity-20">
                <Leaf size={80} className="text-teal-400" />
              </div>
            )}
          </div>
          {gallery.length > 1 && (
            <div className="mt-3 grid grid-cols-6 gap-2">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  aria-label={`Show image ${i + 1} of ${gallery.length}`}
                  aria-current={i === activeImage}
                  className={`aspect-square overflow-hidden rounded-lg border bg-white cursor-pointer ${
                    i === activeImage ? "border-aqua-400" : "border-white/10 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={galleryImage(src, 256)} alt="" className="h-full w-full object-contain" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* RIGHT: Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="flex flex-col gap-5"
        >
          {/* Badges */}
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-slate-300 uppercase tracking-wider">
              {product.category}
            </span>
            <span className="rounded-full bg-aqua-400/10 px-3 py-1 text-xs font-medium text-aqua-300 uppercase tracking-wider">
              {product.waterType}
            </span>
            {product.subCategory && (
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400 uppercase tracking-wider">
                {product.subCategory}
              </span>
            )}
          </div>

          {/* Name */}
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
              {product.name}
            </h1>
            {product.scientificName && (
              <p className="mt-1 text-base italic text-slate-400">
                {product.scientificName}
              </p>
            )}
          </div>

          {/* Price + availability */}
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold text-aqua-400">
              ${price.toFixed(2)}
            </span>
            <AvailabilityBadge status={product.availability} />
          </div>

          {/* Variant options (e.g. tank size) */}
          {siblings.length > 1 && product.variantGroup && (
            <div>
              <p className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">
                {product.variantGroup.label}
              </p>
              <div className="flex flex-wrap gap-2">
                {siblings.map((s) => (
                  <Link
                    key={s.id}
                    href={`/shop/${s.id}`}
                    replace
                    scroll={false}
                    aria-current={s.id === product.id ? "page" : undefined}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                      s.id === product.id
                        ? "border-aqua-400 bg-aqua-400/10 text-white"
                        : "border-white/15 text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    {s.variantGroup!.option} · ${s.price.toFixed(2)}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Options sold from this one page */}
          {product.options && (
            <div>
              <p id="option-label" className="mb-2 text-xs font-medium uppercase tracking-wider text-slate-500">
                Option
              </p>
              <div role="group" aria-labelledby="option-label" className="flex flex-wrap gap-2">
                {product.options.map((o, i) => (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={i === optionIndex}
                    onClick={() => {
                      setOptionIndex(i);
                      setActiveImage(0);
                    }}
                    className={`rounded-full border px-4 py-2 text-sm transition-colors cursor-pointer ${
                      i === optionIndex
                        ? "border-aqua-400 bg-aqua-400/10 text-white"
                        : "border-white/15 text-slate-300 hover:bg-white/5"
                    }`}
                  >
                    {o.label} · ${o.price.toFixed(2)}
                  </button>
                ))}
              </div>
              {option?.live && (
                <p className="mt-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100">
                  This option includes live moss. Open the box the day it arrives. If the moss arrives damaged, send us a
                  photo within 24 hours of delivery. See our{" "}
                  <Link href="/shipping-returns" className="font-semibold underline">
                    Live Arrival Guarantee
                  </Link>
                  .
                </p>
              )}
            </div>
          )}

          {/* Size */}
          {product.size && (
            <p className="text-sm text-slate-400">
              Size: <span className="text-white">{product.size}</span>
            </p>
          )}

          {/* Add to cart */}
          <button
            onClick={addToCart}
            disabled={isOutOfSeason}
            className={`flex items-center justify-center gap-2 rounded-full px-8 py-4 text-sm font-bold uppercase tracking-wide transition-all cursor-pointer disabled:cursor-not-allowed w-full sm:w-auto ${
              isOutOfSeason
                ? "bg-slate-700/50 text-slate-500"
                : isBackorder
                ? "bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30"
                : "bg-coral text-white shadow-lg shadow-coral/20 hover:bg-orange-500 hover:shadow-coral/40 hover:scale-105"
            }`}
          >
            <ShoppingCart size={18} />
            {isOutOfSeason ? "Out of Season" : isBackorder ? "Add to Cart (Backorder)" : added ? "Added to Cart" : "Add to Cart"}
          </button>

          {/* Quick care facts */}
          {product.care && (
            <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {product.care.map((c) => (
                <div key={c.label} className="rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                  <dt className="text-[11px] uppercase tracking-wider text-slate-500">{c.label}</dt>
                  <dd className="text-sm text-white">{c.value}</dd>
                </div>
              ))}
            </dl>
          )}

          {/* Description: rich copy when authored, else the short description */}
          {product.descriptionHtml ? (
            <div
              className="product-copy text-sm text-slate-300 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
            />
          ) : (
            product.description && (
              <p className="text-sm text-slate-400 leading-relaxed">
                {product.description}
              </p>
            )
          )}
        </motion.div>
      </div>

      {/* Detail section — only if FAN data exists */}
      {detail && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid lg:grid-cols-2 gap-8"
        >
          {/* Description */}
          <div className="glass p-8 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-4">About this Plant</h2>
            <div className="text-sm text-slate-300 leading-relaxed space-y-4">
              {detail.description.split('\n\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* Care table */}
          <div className="glass p-8 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-4">Care Guide</h2>
            <dl className="space-y-3">
              {CARE_ROWS.map(({ key, label, icon: Icon }) => {
                const value = detail[key as keyof typeof detail];
                if (!value) return null;
                return (
                  <div key={key} className="flex gap-3 py-2.5 border-b border-white/5 last:border-0">
                    <Icon size={15} className="text-aqua-400 mt-0.5 shrink-0" />
                    <div className="flex flex-col sm:flex-row sm:justify-between w-full gap-1">
                      <dt className="text-xs text-slate-500 uppercase tracking-wider font-medium w-36 shrink-0">
                        {label}
                      </dt>
                      <dd className="text-sm text-white text-right">
                        {value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>
          </div>
        </motion.div>
      )}

      {/* Tags */}
      {product.tags && product.tags.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </main>
  );
}
