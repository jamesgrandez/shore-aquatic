/** Care-guide slug → botanical name, shared by /care-guides and /care. */
/**
 * Slug → botanical name: "Genus species var. variety 'Cultivar Name'".
 * e.g. alternanthera-ficoidea-green → Alternanthera ficoidea 'Green'
 *      anubias-barteri-var-nana    → Anubias barteri var. nana
 */
const CULTIVAR_START = new Set(["red", "green", "pink", "white", "yellow", "purple", "blue", "orange", "gold", "golden", "dwarf", "mini", "giant", "narrow", "broad", "variegated", "cherry"]);
const cap = (w: string) => w.charAt(0).toUpperCase() + w.slice(1);
export function slugToScientificName(slug: string): string {
  const [genus, ...rest] = slug.split("-");
  const out = [cap(genus)];
  let i = 0;
  // second word is a species only if it looks Latin (cultivar-only slugs like nelumbo-decorated-lantern have none)
  const latin = /(us|um|a|ae|is|ii|i|es|ensis|oides|ans|ens|ix|ex|on)$/;
  if (rest[i] && !CULTIVAR_START.has(rest[i]) && !["var", "sp", "cf"].includes(rest[i]) && latin.test(rest[i])) out.push(rest[i++]);
  while (rest[i] && ["var", "sp", "cf", "ssp"].includes(rest[i])) {
    out.push(`${rest[i]}.`);
    i++;
    if (rest[i] && out[out.length - 1] !== "sp.") out.push(rest[i++]);
  }
  const cultivar = rest.slice(i);
  if (cultivar.length) out.push(`'${cultivar.map(cap).join(" ")}'`);
  return out.join(" ");
}
