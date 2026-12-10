import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/mockData";
import { catalogProducts, isBundle } from "@/lib/catalog";
import { getProductImage } from "@/lib/imageMap";
import { findPlantDetail, findPlantDetailEntry } from "@/lib/plantDetails";
import { getRelatedProducts, getQuickFacts, getAboutContext } from "@/lib/productEnrichment";
import { getProductContent } from "@/lib/productContent";
import { GuideFaq } from "@/components/guides/GuideParts";

const allProducts: Product[] = catalogProducts;

export default function ProductEnrichment({ product }: { product: Product }) {
  // Skip the About/Quick-Facts block for products that already render a full
  // hand-written care guide (avoids duplication); always show Related Products.
  const hasCareData = !!(product.scientificName && findPlantDetail(product.scientificName));
  const guideSlug = product.scientificName ? findPlantDetailEntry(product.scientificName)?.[0] ?? null : null;
  const related = getRelatedProducts(product, allProducts, 6);
  const facts = getQuickFacts(product);
  const about = getAboutContext(product);
  const content = getProductContent(product.id);
  const faqJsonLd = content?.faq.length
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: content.faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }
    : null;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-12">
      {/* Plant care guides */}
      {product.category === "Plants" && (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-aqua-400">Plant care</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2 text-sm">
            <li>
              <Link href="/guides/how-many-plants-for-my-tank" className="text-slate-200 hover:text-aqua-300">
                How many plants does my tank need? (calculator) →
              </Link>
            </li>
            <li>
              <Link href="/guides/aquarium-plants-arrival-guide" className="text-slate-200 hover:text-aqua-300">
                Your plants arrived: the first 24 hours →
              </Link>
            </li>
          </ul>
        </div>
      )}

      {/* Internal links: full care guide, and bundles for plant shoppers */}
      {(guideSlug || (product.category === "Plants" && !isBundle(product))) && (
        <div className="flex flex-wrap gap-3">
          {guideSlug && (
            <Link
              href={`/care-guides/${guideSlug}`}
              className="rounded-full border border-aqua-400/30 bg-aqua-400/10 px-5 py-2.5 text-sm font-semibold text-aqua-300 hover:bg-aqua-400/20"
            >
              Read the full {product.scientificName} care guide →
            </Link>
          )}
          {product.category === "Plants" && !isBundle(product) && (
            <Link
              href="/shop/bundles"
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/5"
            >
              Save with plant bundles &amp; variety packs →
            </Link>
          )}
        </div>
      )}

      {/* Long-form product copy (src/content/products/<id>.md) */}
      {content && (content.aboutHtml || content.careAtAGlance.length > 0 || content.whatArrivesHtml) && (
        <div className="grid lg:grid-cols-[minmax(0,1fr)_20rem] gap-8 items-start">
          <div className="space-y-8">
            {content.aboutHtml && (
              <div className="glass p-8 rounded-2xl">
                <h2 className="text-xl font-bold text-white mb-4">About {product.shortName ?? product.name}</h2>
                <div className="guide-copy text-[0.95rem]" dangerouslySetInnerHTML={{ __html: content.aboutHtml }} />
              </div>
            )}
            {content.whatArrivesHtml && (
              <div className="glass p-8 rounded-2xl">
                <h2 className="text-xl font-bold text-white mb-4">What arrives</h2>
                <div className="guide-copy text-[0.95rem]" dangerouslySetInnerHTML={{ __html: content.whatArrivesHtml }} />
              </div>
            )}
          </div>
          {content.careAtAGlance.length > 0 && (
            <div className="glass p-6 rounded-2xl">
              <h2 className="text-lg font-bold text-white mb-3">{content.glanceTitle}</h2>
              <dl className="space-y-2">
                {content.careAtAGlance.map((c) => (
                  <div key={c.label} className="flex justify-between gap-4 py-2 border-b border-white/5 last:border-0">
                    <dt className="text-xs text-slate-500 uppercase tracking-wider font-medium shrink-0">{c.label}</dt>
                    <dd className="text-sm text-white text-right">{c.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      )}
      {content && content.faq.length > 0 && <GuideFaq faq={content.faq} />}
      {faqJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      )}

      {!hasCareData && !content?.aboutHtml && (
        <div className="grid lg:grid-cols-2 gap-8">
          {/* About */}
          <div className="glass p-8 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-4">About {product.name}</h2>
            <p className="text-sm text-slate-300 leading-relaxed">{about}</p>
          </div>

          {/* Quick facts */}
          <div className="glass p-8 rounded-2xl">
            <h2 className="text-xl font-bold text-white mb-4">Quick Facts</h2>
            <dl className="space-y-2.5">
              {facts.map((f) => (
                <div key={f.label} className="flex justify-between gap-4 py-2 border-b border-white/5 last:border-0">
                  <dt className="text-xs text-slate-500 uppercase tracking-wider font-medium shrink-0">{f.label}</dt>
                  <dd className="text-sm text-white text-right">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}

      {/* Related products — internal-link mesh */}
      {related.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-white mb-5">{product.pairsWith ? "Pairs well with" : "You Might Also Like"}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {related.map((p) => {
              const img = getProductImage(p.id);
              return (
                <Link
                  key={p.id}
                  href={`/shop/${p.id}`}
                  className="group block rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden hover:border-aqua-400/30 transition-colors"
                >
                  <div className="h-24 overflow-hidden">
                    {img ? (
                      <Image
                        src={img}
                        alt={p.name}
                        width={240}
                        height={180}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        loading="lazy"
                      />
                    ) : (
                      <div className={`w-full h-full bg-gradient-to-br ${p.imageGradient}`} />
                    )}
                  </div>
                  <div className="p-2.5">
                    <p className="text-[11px] font-medium text-white leading-tight line-clamp-2 group-hover:text-aqua-300 transition-colors">
                      {p.shortName ?? p.name}
                    </p>
                    <p className="mt-1 text-[11px] font-bold text-aqua-400">${p.price.toFixed(2)}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
