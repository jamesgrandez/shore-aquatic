"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Copy, Check, Search } from "lucide-react";

type Gtag = (...args: unknown[]) => void;
const gtag: Gtag = (...args) => {
  const g = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof g === "function") g(...args);
};

export type RenderedSection = {
  id: string;
  title: string;
  icon: string;
  introHtml: string;
  chips: string[];
  bodyHtml: string;
};

/** Open the <details> for an anchor and scroll it into view (below the fixed navbar). */
function openAndScroll(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el instanceof HTMLDetailsElement) el.open = true;
  requestAnimationFrame(() => {
    // offset = the fixed navbar's real height (taller on phones) + a little air
    const nav = document.querySelector("header, nav");
    const offset = (nav ? nav.getBoundingClientRect().bottom : 64) + 12;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  });
}

export function TileGrid({ sections }: { sections: { id: string; tile: string; icon: string }[] }) {
  return (
    <nav aria-label="What arrived?" className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
      {sections.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          onClick={(e) => {
            e.preventDefault();
            history.replaceState(null, "", `#${s.id}`);
            gtag("event", "select_content", { content_type: "care_section", item_id: s.id });
            openAndScroll(s.id);
          }}
          className="flex min-h-[3.75rem] items-center gap-2.5 rounded-xl border border-aqua-400/25 bg-[#0e4a5c]/60 px-3 py-3 text-left text-sm font-semibold text-[#f6efd9] transition-colors hover:border-aqua-400/60 hover:bg-[#0e4a5c]"
        >
          <span aria-hidden className="text-xl leading-none">{s.icon}</span>
          <span className="leading-tight">{s.tile}</span>
        </a>
      ))}
    </nav>
  );
}

export function CareSections({ sections }: { sections: RenderedSection[] }) {
  // Open + scroll to the section named in the URL hash (on load and on hash change).
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (id) openAndScroll(id);
    };
    go();
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  return (
    <div className="space-y-3">
      {sections.map((s) => (
        <details
          key={s.id}
          id={s.id}
          className="group scroll-mt-28 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] open:border-aqua-400/30"
        >
          <summary className="flex cursor-pointer list-none items-center gap-3 px-5 py-4 hover:bg-white/5">
            <span aria-hidden className="text-2xl leading-none">{s.icon}</span>
            <h2 className="flex-1 text-lg font-bold text-white">{s.title}</h2>
            <span aria-hidden className="text-xl text-aqua-300 transition-transform group-open:rotate-45">+</span>
          </summary>
          <div className="border-t border-white/5 px-5 pb-6 pt-4">
            {s.introHtml && <div className="guide-copy" dangerouslySetInnerHTML={{ __html: s.introHtml }} />}
            {s.chips.length > 0 && (
              <ul className="mb-4 flex flex-wrap gap-2" aria-label="Water parameters">
                {s.chips.map((c) => (
                  <li key={c} className="rounded-full border border-aqua-400/30 bg-aqua-400/10 px-3 py-1 text-sm font-semibold text-aqua-200">
                    {c}
                  </li>
                ))}
              </ul>
            )}
            <div className="guide-copy" dangerouslySetInnerHTML={{ __html: s.bodyHtml }} />
          </div>
        </details>
      ))}
    </div>
  );
}

export function PromoCode({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // older browsers: select-and-copy fallback
      const ta = document.createElement("textarea");
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch {}
      ta.remove();
    }
    gtag("event", "copy_promo_code", { code });
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="flex items-stretch justify-center gap-2">
      <span className="rounded-xl border-2 border-dashed border-[#f6efd9]/60 bg-[#0b3a4a] px-6 py-3 font-mono text-3xl font-bold tracking-[0.2em] text-[#f6efd9]">
        {code}
      </span>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy code ${code}`}
        className="inline-flex min-w-[6.5rem] items-center justify-center gap-2 rounded-xl bg-aqua-400 px-4 text-sm font-bold text-ocean-950 hover:bg-aqua-300 cursor-pointer"
      >
        {copied ? <Check size={16} /> : <Copy size={16} />}
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}

export function GuideSearch({ guides }: { guides: { slug: string; name: string; sci: string }[] }) {
  const [q, setQ] = useState("");
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (t.length < 2) return [];
    return guides.filter((g) => `${g.name} ${g.sci}`.toLowerCase().includes(t)).slice(0, 8);
  }, [q, guides]);
  return (
    <div>
      <label className="relative block">
        <span className="sr-only">Search plant care guides</span>
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" aria-hidden />
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="e.g. Java fern, Anubias, water lily"
          className="w-full rounded-xl border border-white/15 bg-ocean-950 py-3 pl-10 pr-3 text-base text-white placeholder:text-slate-500 focus:border-aqua-400 focus:outline-none"
        />
      </label>
      {hits.length > 0 && (
        <ul className="mt-2 divide-y divide-white/5 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
          {hits.map((g) => (
            <li key={g.slug}>
              <Link href={`/care-guides/${g.slug}`} className="block px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5 hover:text-aqua-300">
                {g.name} <span className="italic text-slate-500">{g.sci}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      {q.trim().length >= 2 && hits.length === 0 && (
        <p className="mt-2 text-sm text-slate-400">No guide found. Browse the full list below.</p>
      )}
    </div>
  );
}
