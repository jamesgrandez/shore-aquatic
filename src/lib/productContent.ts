/**
 * productContent.ts — optional long-form copy for product pages.
 *
 * One file per product: src/content/products/<product-id>.md (see _TEMPLATE.md).
 * Frontmatter = "care at a glance" facts; body sections:
 *   ## About          → 2–3 paragraphs
 *   ## What arrives   → what's in the box
 *   ## FAQ            → **Question** / answer pairs (also emitted as FAQPage JSON-LD)
 * Files starting with "_" are ignored. Products without a file render as before.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { extractFaq, parseFrontmatter, renderBlocks } from "./guides";

const DIR = path.join(process.cwd(), "src", "content", "products");

const CARE_FIELDS: { key: string; label: string }[] = [
  { key: "light", label: "Light" },
  { key: "co2", label: "CO2" },
  { key: "growth_rate", label: "Growth rate" },
  { key: "placement", label: "Placement" },
  { key: "temperature", label: "Temperature" },
  { key: "difficulty", label: "Difficulty" },
  // accessories
  { key: "size", label: "Size" },
  { key: "material", label: "Material" },
  { key: "uses", label: "Uses" },
  { key: "best_for", label: "Best for" },
  { key: "setup", label: "Setup" },
];

export interface ProductContent {
  /** Heading for the facts box ("Care at a glance" unless `glance_title` is set). */
  glanceTitle: string;
  careAtAGlance: { label: string; value: string }[];
  aboutHtml: string;
  whatArrivesHtml: string;
  faq: { q: string; a: string; aHtml: string }[];
}

function section(body: string, title: string): string {
  const re = new RegExp(`^## ${title}\\s*$([\\s\\S]*?)(?=^## |(?![\\s\\S]))`, "mi");
  const m = re.exec(body);
  return m ? renderBlocks(m[1].split(/\r?\n/)) : "";
}

export function getProductContent(id: string): ProductContent | null {
  if (!/^[a-z0-9-]+$/i.test(id)) return null;
  const file = path.join(DIR, `${id}.md`);
  if (!existsSync(file)) return null;
  const { data, body } = parseFrontmatter(readFileSync(file, "utf-8"));
  const { faq } = extractFaq(body);
  return {
    glanceTitle: typeof data.glance_title === "string" ? data.glance_title : "Care at a glance",
    careAtAGlance: CARE_FIELDS.filter((f) => typeof data[f.key] === "string" && data[f.key]).map((f) => ({
      label: f.label,
      value: data[f.key] as string,
    })),
    aboutHtml: section(body, "About"),
    whatArrivesHtml: section(body, "What arrives"),
    faq,
  };
}
