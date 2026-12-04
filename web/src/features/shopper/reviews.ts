import type { ProductSummary } from "./products";

export type ProductReview = {
  id: string;
  reviewer: string;
  date: string;
  stars: 1 | 2 | 3 | 4 | 5;
  size?: string;
  body?: string;
  photo?: { image: NonNullable<ProductSummary["image"]>; label: string };
};

export const sampleReviews: Readonly<Record<string, readonly ProductReview[]>> =
  {
    "packed-rice": [
      {
        id: "rice-1",
        reviewer: "Mercy W.",
        date: "2026-11-30",
        stars: 5,
        size: "1 kg bag",
        body: "The bag arrived sealed. The rice cooked evenly and was enough for several meals.",
      },
      {
        id: "rice-2",
        reviewer: "Anonymous shopper",
        date: "2026-12-02",
        stars: 5,
        size: "500 g bag",
      },
      {
        id: "rice-3",
        reviewer: "Brian O.",
        date: "2026-11-28",
        stars: 4,
        size: "1 kg bag",
        body: "Good for everyday cooking. The label could make the grain type clearer.",
      },
      {
        id: "rice-4",
        reviewer: "Njeri K.",
        date: "2026-12-01",
        stars: 5,
        size: "500 g bag",
        body: "The smaller bag was just the right size for trying it out.",
      },
      {
        id: "rice-5",
        reviewer: "Anonymous shopper",
        date: "2026-11-26",
        stars: 5,
        size: "1 kg bag",
      },
      {
        id: "rice-6",
        reviewer: "Faith M.",
        date: "2026-11-25",
        stars: 5,
        size: "500 g bag",
        body: "Easy to store and enough for the two of us.",
      },
    ],
    "countertop-blender": [
      {
        id: "blender-1",
        reviewer: "Amina N.",
        date: "2026-12-01",
        stars: 5,
        body: "The speed dial is easy to reach, and the large jar fits a batch of smoothies for my family.",
        photo: {
          image: { url: "/sample-inventory/blender-controls.webp" },
          label: "Close-up of the blender controls",
        },
      },
      {
        id: "blender-2",
        reviewer: "Kevin M.",
        date: "2026-12-03",
        stars: 4,
        body: "It blends frozen fruit well. The motor is a bit loud at the highest speed.",
      },
      {
        id: "blender-3",
        reviewer: "Joy A.",
        date: "2026-11-30",
        stars: 5,
        body: "I use the second jar for smaller batches. Both jars are easy to rinse.",
        photo: {
          image: { url: "/sample-inventory/blender-accessory.webp" },
          label: "The blender’s second jar",
        },
      },
      {
        id: "blender-4",
        reviewer: "Anonymous shopper",
        date: "2026-12-02",
        stars: 5,
      },
      {
        id: "blender-5",
        reviewer: "Sam K.",
        date: "2026-11-29",
        stars: 4,
        body: "The base sits firmly on the counter. I would have liked a longer power cord.",
      },
    ],
    "loose-rice": [
      {
        id: "loose-rice-1",
        reviewer: "Esther M.",
        date: "2026-12-01",
        stars: 5,
        size: "500 g",
        body: "I tried the smallest portion first. It was enough for dinner and a little left over for lunch.",
      },
      {
        id: "loose-rice-2",
        reviewer: "Daniel K.",
        date: "2026-12-03",
        stars: 4,
        size: "2 kg",
        body: "The rice cooked well with beans. I would have liked the weight written on the bag.",
      },
      {
        id: "loose-rice-3",
        reviewer: "Salma A.",
        date: "2026-11-29",
        stars: 5,
        size: "500 g",
        body: "I ordered two portions and received them in separate bags, which made them easier to store.",
      },
      {
        id: "loose-rice-4",
        reviewer: "Anonymous shopper",
        date: "2026-11-30",
        stars: 5,
        size: "1 kg",
      },
      {
        id: "loose-rice-5",
        reviewer: "John O.",
        date: "2026-11-26",
        stars: 4,
        size: "3 kg",
        body: "Good for cooking in batches. I transferred it to a container when it arrived.",
      },
      {
        id: "loose-rice-6",
        reviewer: "Wanjiku N.",
        date: "2026-11-28",
        stars: 5,
        size: "1 kg",
        body: "The grains stayed separate when I made pilau.",
      },
    ],
    "bottled-water-multipack": [
      {
        id: "water-pack-1",
        reviewer: "Neema J.",
        date: "2026-12-02",
        stars: 5,
        size: "12 × 500 mL",
        body: "We bought a pack for a small meeting. All twelve bottles were there and the caps were sealed.",
        photo: {
          image: { url: "/featured-essentials.webp", spritePosition: "0% 0%" },
          label: "Sample photo of sealed drinking water bottles",
        },
      },
      {
        id: "water-pack-2",
        reviewer: "Peter L.",
        date: "2026-11-27",
        stars: 4,
        size: "6 × 500 mL",
        body: "The bottles were fine. The outer wrapping was loose when the pack arrived.",
      },
      {
        id: "water-pack-3",
        reviewer: "Anonymous shopper",
        date: "2026-12-03",
        stars: 5,
        size: "6 × 1 L",
      },
      {
        id: "water-pack-4",
        reviewer: "Ruth A.",
        date: "2026-12-01",
        stars: 4,
        size: "6 × 500 mL",
        body: "The small bottles fit neatly in our lunch bags.",
      },
    ],
    "seasonal-fruit-basket": [
      {
        id: "fruit-basket-1",
        reviewer: "Lydia B.",
        date: "2026-12-01",
        stars: 5,
        body: "There was a good mix for the week. We ate the ripe mango first and saved the bananas for later.",
        photo: {
          image: { url: "/groceries-preview.webp", spritePosition: "100% 0%" },
          label: "Sample photo of mangoes, bananas, avocado and passion fruit",
        },
      },
      {
        id: "fruit-basket-2",
        reviewer: "Chris M.",
        date: "2026-12-03",
        stars: 4,
        body: "The fruit was in good condition. A few pieces needed another day to ripen.",
      },
      {
        id: "fruit-basket-3",
        reviewer: "Anonymous shopper",
        date: "2026-11-30",
        stars: 5,
      },
    ],
  };
