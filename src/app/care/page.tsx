import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import { renderBlocks, inlineMd } from "@/lib/guides";
import { plantDetails } from "@/lib/plantDetails";
import { slugToScientificName } from "@/lib/botanicalName";
import {
  CARE_HERO,
  CARE_SECTIONS,
  GUARANTEE,
  GUARANTEE_BANNER,
  LICENSES,
  PROMO,
} from "@/content/care/landing";
import { CareSections, GuideSearch, PromoCode, TileGrid, type RenderedSection } from "./CareInteractive";

const OG_IMAGE = "https://cdn.shopify.com/s/files/1/0266/9799/0330/files/71pIq7DDDwL._AC_SL1080.jpg?v=1794501595";

// Reached from the printed QR card (/card → /care). Not indexed and not in the
// sitemap: it shows a working discount code, and the species guides cover SEO.
export const metadata: Metadata = {
  title: { absolute: "Care & Acclimation Guide | Shore Aquatic" },
  description:
    "Step-by-step acclimation and care for live aquarium plants, floating plants, pond plants, snails, invertebrates, Berghia, corals, macroalgae and dry goods from Shore Aquatic.",
  robots: { index: false, follow: true },
  alternates: { canonical: "https://shoreaquatic.com/care" },
  openGraph: {
    title: "Care & Acclimation Guide | Shore Aquatic",
    description: "Step-by-step acclimation and care for everything we ship.",
    url: "https://shoreaquatic.com/care",
    images: [{ url: OG_IMAGE, width: 1064, height: 1064, alt: "Shore Aquatic live aquarium plants" }],
  },
};

const md = (s: string) => renderBlocks(s.split(/\r?\n/));

export default function CarePage() {
  const sections: RenderedSection[] = CARE_SECTIONS.map((s) => ({
    id: s.id,
    title: s.title,
    icon: s.icon,
    introHtml: s.intro ? `<p>${inlineMd(s.intro)}</p>` : "",
    chips: s.chips ?? [],
    bodyHtml: md(s.body),
  }));
  const guides = Object.entries(plantDetails)
    .map(([slug, d]) => {
      const sci = slugToScientificName(slug);
      return { slug, sci, name: d.commonName.trim() || sci };
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <main className="pt-16 bg-ocean-950">
      {/* Hero — short so the tiles show above the fold on a phone */}
      <section className="bg-gradient-to-b from-[#0b3a4a] to-[#082c38] px-4 pt-12 pb-6 sm:pt-14 sm:pb-10">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-[1.65rem] sm:text-4xl font-bold leading-tight text-[#f6efd9]">{CARE_HERO.title}</h1>
          <p className="mt-2 text-[0.95rem] sm:text-lg text-aqua-100/90">{CARE_HERO.sub}</p>
          <p className="mt-5 mb-2.5 text-xs font-semibold uppercase tracking-widest text-aqua-300">What arrived?</p>
          <TileGrid sections={CARE_SECTIONS.map(({ id, tile, icon }) => ({ id, tile, icon }))} />
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-6 sm:py-10 space-y-8">
        {/* Guarantee banner */}
        <a
          href="#guarantee"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-100 hover:bg-emerald-400/15"
        >
          <span>✅ {GUARANTEE_BANNER}</span>
          <span className="shrink-0 font-semibold text-emerald-300">Details ↓</span>
        </a>

        {/* Start here */}
        <section className="rounded-2xl border border-aqua-400/20 bg-[#0b3a4a]/40 p-5">
          <p className="guide-copy text-[0.95rem]">{CARE_HERO.intro}</p>
          <h2 className="mt-3 text-base font-bold text-[#f6efd9]">Start here (everything live):</h2>
          <ol className="guide-copy mt-2 list-decimal pl-5 text-[0.95rem]">
            {CARE_HERO.startHere.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>

        {/* Guide sections */}
        <CareSections sections={sections} />

        {/* Species search */}
        <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-lg font-bold text-white">Looking for a specific plant?</h2>
          <p className="mt-1 mb-3 text-sm text-slate-400">Search {guides.length}+ species care guides.</p>
          <GuideSearch guides={guides} />
          <Link href="/care-guides" className="mt-3 inline-block text-sm font-semibold text-aqua-400 hover:underline">
            Browse all care guides →
          </Link>
        </section>

        {/* SA10 promo */}
        <section className="rounded-2xl border border-[#f6efd9]/20 bg-gradient-to-br from-[#0b3a4a] to-[#0e4a5c] p-6 text-center">
          <h2 className="text-2xl font-bold text-[#f6efd9]">{PROMO.headline}</h2>
          <div className="mt-4">
            <PromoCode code={PROMO.code} />
          </div>
          <p className="mt-3 text-sm text-aqua-100/80">{PROMO.fine}</p>
          <Link
            href={`/shop?discount=${PROMO.code}`}
            className="mt-5 inline-block rounded-full bg-coral px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-coral/25 hover:bg-orange-500"
          >
            Shop now
          </Link>
        </section>

        {/* Live Arrival Guarantee */}
        <section id="guarantee" className="scroll-mt-28 rounded-2xl border border-emerald-400/25 bg-white/[0.03] p-5">
          <h2 className="text-lg font-bold text-white">{GUARANTEE.title}</h2>
          <div className="guide-copy mt-2" dangerouslySetInnerHTML={{ __html: md(GUARANTEE.body) }} />
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-sm text-slate-300">
          <h2 className="text-lg font-bold text-white">Questions?</h2>
          <p className="mt-1">
            We&apos;re happy to help.{" "}
            <Link href="/contact" className="font-semibold text-aqua-400 hover:underline">
              Contact Shore Aquatic →
            </Link>
          </p>
          <p className="mt-3 text-xs text-slate-500">{LICENSES}</p>
        </section>
      </div>
      <Footer />
    </main>
  );
}
