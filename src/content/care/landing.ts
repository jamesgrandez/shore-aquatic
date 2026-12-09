/**
 * /care landing page content (QR thank-you card → /card → /care).
 *
 * Copy from the Dec 9 2026 handoff, word for word. Lines marked [CONFIRM] in the
 * handoff are intentionally left out until James answers:
 *   1. Snails water hardness "12–18 kH" (KH or GH?)
 *   2. Invertebrates temperature 68–74°F vs snails 68–84°F
 *   3. Corals: float/drip steps, or point to the Invertebrates steps?
 *   4. Dry goods: real copy (the placeholder below is shown meanwhile)
 *   5. Email/phone on the page (we link to /contact, which already lists them)
 *
 * `body` is Markdown (### headings, numbered/bulleted lists, tables, **bold**,
 * *italic*, [links](/path)) rendered by the guides renderer.
 */
export interface CareSection {
  id: string;
  title: string;
  tile: string;
  icon: string;
  intro: string;
  chips?: string[];
  body: string;
}

export const CARE_HERO = {
  title: "Your Aquatic Care & Setup Guide",
  sub: "Thanks for your order! Select what arrived below for step-by-step acclimation and care.",
  intro:
    "Thanks for your order and welcome to the Shore Aquatic family! Live plants and animals have just been through shipping, so a few minutes of careful acclimation makes a big difference. Find what arrived below and follow the steps.",
  startHere: [
    "Open the box in a dim room. A sudden jump from a dark box to bright light is stressful.",
    "Match temperatures first. Float the sealed bag or cup in your tank or pond.",
    "Don't pour shipping water into your tank.",
    "Give everything time. Most livestock looks sluggish for the first few hours.",
  ],
};

export const GUARANTEE_BANNER = "Live arrival guaranteed. Photo within 24 hours of delivery → we'll make it right.";

export const CARE_SECTIONS: CareSection[] = [
  {
    id: "aquarium-plants",
    title: "Aquarium Plants",
    tile: "Aquarium Plants",
    icon: "🌿",
    intro: "Different plants go in different ways. Find your plant type below.",
    body: `### Rooted plants (potted or bare-root)
1. If potted, carefully slide the plant out of the pot.
2. If it's in rock wool, gently pull the rock wool away and throw it out, exposing the roots.
3. Trim about one quarter of the roots with sharp scissors. This encourages fresh root growth.
4. Make a hole in the substrate as deep as the plant will sit, set the plant in and fill around it. Keep the crown (where roots meet leaves) just visible at the surface.

### Stem plants
Plant stems in groups, but give each stem its own hole so one decaying stem can't spread rot to the rest.
1. Remove the lead weight or tie from the bunch.
2. Trim off any decaying stem, then strip the bottom 2–4 leaves to expose the nodes. Buried leaves rot.
3. Plant each stem 2–4 nodes deep. New roots grow from the buried nodes.

### Rootless plants (attach to wood or stone)
These have no true roots, so they're tied onto decor instead of planted. It's easiest out of the water.
1. Position the wood or stone the way it will sit in the tank.
2. Place the plant on it.
3. Wrap and tie it on with fishing line or cotton thread.

### Bulbs, tubers and rhizomes
Trim any roots that are damaged or black, taking care not to cut the plant body.
- **Bulbs and tubers:** plant so about half the bulb sits above the substrate, with all leaves clear.
- **Rhizomes (Anubias, Java Fern, etc.):** never bury the rhizome. That's where the leaves sprout. Angle it so the roots go into the substrate and the rhizome stays above, or tie it to wood or stone like a rootless plant.

Need species-specific care? → [Browse all plant care guides](/care-guides)`,
  },
  {
    id: "floating-plants",
    title: "Floating Plants",
    tile: "Floating Plants",
    icon: "🍃",
    intro:
      "Floaters such as Duckweed, Salvinia minima and Red Root Floaters filter the water, shade the tank and feed fish and invertebrates.",
    body: `### Acclimation
1. Float the sealed bag or cup in your tank or pond for 20–30 minutes to match temperature.
2. Move the plants into a container of your tank or pond water for 1 hour.
3. Gently spread them on the surface.

### Care basics
- Calm water. Strong surface flow damages floaters and pushes them under.
- Moderate light (indirect sun or full-spectrum LED). Avoid harsh direct sun indoors.
- Nutrient-rich water is ideal. A little liquid fertilizer helps if your water is very clean.
- Floaters grow fast. Skim or net out the extra regularly so plants below still get light and the surface still exchanges oxygen.
- Some browning or yellowing after shipping is normal. Plants usually recover within 24–48 hours under light.

| | Duckweed (*Lemna minor*) | Salvinia minima | Red Root Floaters (*Phyllanthus fluitans*) |
|---|---|---|---|
| Temp | 60–85°F (15–29°C) | 65–90°F (18–32°C) | Tropical |
| pH | 6.5–7.5 | 6.0–8.0 | — |
| Light | Low to high | Medium to high | Low to survive, higher to spread fast |
| Growth | Doubles every 2–3 days | Forms dense mats | Fast in high light and nutrients |

### Red Root Floaters: green to red
Ours ship green. That's a sign of healthy, well-fed plants. To bring out the red leaves and roots, lower nitrate levels and raise your lighting. More nitrogen keeps them green, less turns them red. Keep the current gentle. Fertilizer isn't required but speeds up growth.

**Important:** never release floating plants into ponds, lakes or streams. Several are invasive in the wild.`,
  },
  {
    id: "pond-plants",
    title: "Pond & Water Garden Plants",
    tile: "Pond & Water Garden",
    icon: "🪷",
    intro:
      "Plant everything in pots instead of directly on the pond bottom so you can lift them out for care. All water garden plants want **at least 5 hours of direct sun a day**. Fertilize regularly through the growing season.",
    body: `### Tropical water lilies (day and night blooming)
- Use a pot at least 12" across (3–5 gallon).
- Fill halfway with heavy garden soil (not potting mix), add 2–4 fertilizer tablets, then fill to about 2" from the top.
- Set the plant upright with roots gently buried. **Don't bury the growing tip.**
- Top with 1–2" of gravel or sand to hold the soil in, keeping it clear of the crown.
- Lower to about 6" below the surface, then to 12" as it grows.
- **Wait until the water is at least 70°F.** Planting too early can push tropicals into dormancy. They bloom late spring to early fall.

### Hardy water lilies
- Same as tropicals, but use a **wide** pot. Hardies grow sideways across it.
- Plant the rhizome against one edge at about a 45° angle with the growing tip exposed.
- Start 6" deep and lower to 12–18" as it grows.
- Plant in early spring. They bloom about June to September, go dormant in cold months and regrow in spring.

### Marginal / bog plants
- Use individual 1–3 gallon pots. If a plant came in a 2" net pot, plant it net pot and all so the roots aren't disturbed.
- Fertilize 1 tablet for a 1-gallon pot, 2 tablets for 2–3 gallons.
- Set them only 1–3" below the surface. They grow up and out of the water at the pond's edge.

### Floating pond plants
No planting needed. Just place them on the water. They like tropical temperatures and won't survive frost.

### Oxygenating (submerged) plants
Every pond should have some. They keep water clear, compete with algae and add oxygen. Plant in a 1-gallon pot like the lilies, fully submerged at least 12" deep, and fertilize once a month with one tablet.`,
  },
  {
    id: "snails",
    title: "Snails",
    tile: "Snails",
    icon: "🐌",
    intro:
      "Snails are tough, but acclimating them properly cuts stress, and matching temperature matters most. We recommend drip acclimation.",
    chips: ["68–84°F", "pH 7.6–8.4"],
    body: `1. Place the snails in a container with their shipping water.
2. Slowly drip in water from your tank.
3. Let them sit in the new water for about 30 minutes.
4. Move them into the tank carefully, one at a time.

**Are your snails not moving?** That's normal after shipping. Many stay closed up for hours. Give them up to 24 hours to settle in. If any haven't moved after 24 hours, see our [Live Arrival Guarantee](#guarantee) below. For snails, the photo needs to show the **trapdoor (operculum/foot)** of each snail.`,
  },
  {
    id: "invertebrates",
    title: "Invertebrates",
    tile: "Invertebrates",
    icon: "🦐",
    intro: "Congratulations on your new critters! Check that your tank is in range **before** you start.",
    body: `| Parameter | Target |
|---|---|
| Specific gravity | 1.020–1.025 |
| pH | 8.1–8.4 |
| Alkalinity | 8–12 dKH |
| Ammonia | Not detectable |
| Nitrite | Not detectable |
| Nitrate | Under 20 ppm (ideally undetectable) |
| Phosphate | Under 0.2 ppm (ideally undetectable) |
| Calcium | 350–450 ppm |
| Magnesium | 1250–1350 ppm |

1. Dim the room and turn off the aquarium lights.
2. Take the bag out of the box. **Don't open it yet.**
3. Let the sealed bag sit at room temperature for about 20 minutes.
4. Float the sealed bag in your tank for about 20 minutes so the temperatures match.
5. Open the bag. With clean hands, gently move the animal into the tank. Don't use a net, and bring as little bag water as possible.
6. Throw out the bag and the shipping water. **Never add it to your tank.** It can carry ammonia.
7. Keep the lights off for an hour or two, then bring them up gradually if you can.`,
  },
  {
    id: "berghia",
    title: "Berghia Nudibranchs",
    tile: "Berghia Nudibranchs",
    icon: "🐚",
    intro: "Berghia are natural Aiptasia predators, and they do best when introduced gently.",
    body: `**Before you begin:** our Berghia are raised at **1.025 salinity with zero nitrates**. If your water is very different, acclimate more slowly. If the package arrived unusually hot or cold, acclimate faster than usual.

**You'll need:** airline tubing (3/8" or smaller) or a small clean cup, a pipette, a clean plastic pitcher, a timer, and a calm setup (no kids, pets or rushing).

1. **Inspect.** Berghia hide in bag folds and cup creases, so check carefully. Sluggish on arrival is normal.
2. **Match temperature.** Float the closed container in your display or sump for 15–20 minutes.
3. **Acclimate.** Use the drip method (best) or the cup method (simple), below.
4. **Optional:** offer a small Aiptasia during acclimation. **Don't set Aiptasia directly on a Berghia.** It can sting or eat it.
5. **Transfer.** Feed your fish first, then turn off lights, pumps and powerheads. Use the pipette (**never your hands**) to place each Berghia directly on live rock, not sand or open water. When they've gripped (5–10 minutes), turn the equipment back on.

- *Drip (best):* set the open bag in a tall pitcher with the top folded over the rim. Run airline tubing from your tank and tie a knot or use a valve for about 5–8 drops per second. Continue about 1 hour, until the water volume doubles.
- *Cup (simple):* with the Berghia near the bottom, gently pour out about 1/3 of the shipping water, add tank water equal to about 1/4 of the cup, and wait 30 minutes. Repeat until the cup is full.

**Tips:** they can look small after shipping and often double in size once they settle and eat. Handle them as little as possible. Give them time, and once established they'll go to work on your Aiptasia.`,
  },
  {
    id: "corals",
    title: "Corals",
    tile: "Corals",
    icon: "🪸",
    intro: "Corals usually ship better than fish but still need careful handling to stay healthy long-term.",
    body: `- **Don't dip on arrival.** Shipping is stressful, and dipping right away can do permanent damage. Wrong dip methods and timing are a major cause of coral loss. If you dip, get the timing and solution strength exactly right.
- **Blow them off.** During acclimation, gently blow water over the coral with a pipette or baster to dislodge hitchhikers.
- **Quarantine if you can.** We take great care to ship clean, pest-free corals, but we recommend inspecting and quarantining every new arrival. A separate quarantine tank with a 3–4 week dip-and-clean routine works well. Contact us if you'd like guidance.
- **SPS & LPS:** never touch live tissue. Pressure and skin oils harm it. Hold by the frag plug or rock base.
- **Zoanthids & Palythoa:** wear gloves, eye protection and a mask. These can carry **palytoxin**. Don't touch your face, and wash your hands well afterward.`,
  },
  {
    id: "macroalgae",
    title: "Marine Macroalgae",
    tile: "Marine Macroalgae",
    icon: "🌱",
    intro: "",
    body: `1. **Temperature.** Float the macroalgae in your tank or refugium. If your tank runs at room temperature (no heavy heater or chiller use), just let it sit in the room for about 15 minutes.
2. **Rinse.** Fill a bowl with tank water and rinse the macroalgae in it to remove detritus, nuisance algae and any pests. Move the macro into the tank and **throw out the bowl water**.
3. **Light.** Macros can be shocked by sudden bright light, just like corals. Keep the refugium light off for the first day, or dim it until the next day. Then start low and raise the intensity gradually over about a week. AI lights have an acclimation setting that does this for you.`,
  },
  {
    id: "dry-goods",
    title: "Dry Goods",
    tile: "Dry Goods",
    icon: "📦",
    intro: "Dry goods ship ready to use. Follow the manufacturer's directions on the label.",
    body: `Questions about using a product with your plants or livestock? [Contact us](/contact) and we'll help.`,
  },
];

export const GUARANTEE = {
  title: "Live Arrival Guarantee",
  body: `We guarantee live arrival on our plants and livestock. If something arrives dead:
1. **Within 24 hours of delivery**, take a clear photo of the dead plants or animals. For snails, show the trapdoor (foot) of each one.
2. **Ordered on shoreaquatic.com?** Email the photo and your order number to us.
3. **Ordered on Etsy or another marketplace?** Send it through that platform's return/replace or message option.

We'll get it resolved quickly.
Please remember that most livestock and plants need several hours to recover from shipping, so give them time before deciding.`,
};

export const LICENSES = "Licensed Stock Dealer #48026808 · Certified Aquaculture Facility #AQ3616100";

export const PROMO = {
  code: "SA10",
  headline: "Save 10% on your next order",
  fine: "One use per customer. Can't be combined with other discounts.",
};
