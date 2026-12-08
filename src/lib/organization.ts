/**
 * Organization identity for structured data.
 * Add the Amazon storefront, Etsy shop and Faire URLs here when confirmed —
 * they flow into both the LocalBusiness (layout) and Organization (homepage) JSON-LD.
 */
export const SOCIAL_PROFILES: string[] = [
  "https://www.facebook.com/ShoreAquatic/",
  "https://www.instagram.com/shoreaquatic/",
  // TODO(James): Amazon storefront, Etsy shop, Faire page
];

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://shoreaquatic.com/#organization",
  name: "Shore Aquatic",
  legalName: "Shore Aquatic LLC",
  url: "https://shoreaquatic.com",
  logo: "https://shoreaquatic.com/icon.png",
  email: "shoreaquatic@gmail.com",
  telephone: "+1-954-253-9275",
  sameAs: SOCIAL_PROFILES,
};
