import featuredSampleProducts from "./featured-products.fixture.json";

type ProductImage = {
  url: string;
  spritePosition?: string;
  fit?: "contain";
};

export type ProductSummary = {
  id: string;
  name: string;
  vendor: string;
  locality: string;
  price: number;
  previousPrice?: number;
  unit: string;
  inStock: boolean;
  rating?: { score: number; count: number };
  image?: ProductImage;
};

export type SampleProduct = ProductSummary & {
  category: string;
  subcategory?: string;
  addedAt?: string;
  isNew?: boolean;
  isBestSeller?: boolean;
};

export const sampleProducts: readonly SampleProduct[] = [
  {
    id: "seasonal-fruit-basket",
    name: "Seasonal fruit basket",
    vendor: "Market Greens",
    locality: "Nakuru CBD",
    price: 350,
    previousPrice: 400,
    unit: "basket",
    inStock: true,
    rating: { score: 4.7, count: 12 },
    addedAt: "2026-12-01",
    isBestSeller: true,
    category: "groceries-produce",
    subcategory: "fruits",
    image: { url: "/groceries-preview.webp", spritePosition: "100% 0%" },
  },
  {
    id: "fresh-vegetable-bundle",
    name: "Fresh vegetable bundle",
    vendor: "Market Greens",
    locality: "Nakuru CBD",
    price: 180,
    previousPrice: 220,
    unit: "bundle",
    inStock: true,
    rating: { score: 4.6, count: 8 },
    addedAt: "2026-12-03",
    isNew: true,
    category: "groceries-produce",
    subcategory: "vegetables",
    image: { url: "/groceries-preview.webp", spritePosition: "0% 100%" },
  },
  {
    id: "pantry-staples-pack",
    name: "Pantry staples pack",
    vendor: "Corner Grocer",
    locality: "Milimani",
    price: 580,
    previousPrice: 650,
    unit: "pack",
    inStock: true,
    rating: { score: 4.8, count: 6 },
    addedAt: "2026-11-29",
    isBestSeller: true,
    category: "groceries-produce",
    subcategory: "pantry-staples",
    image: { url: "/groceries-preview.webp", spritePosition: "100% 100%" },
  },
  {
    id: "mixed-produce-box",
    name: "Mixed produce box",
    vendor: "Corner Grocer",
    locality: "Milimani",
    price: 460,
    previousPrice: 520,
    unit: "box",
    inStock: false,
    rating: { score: 4.5, count: 4 },
    addedAt: "2026-11-30",
    category: "groceries-produce",
    image: { url: "/groceries-preview.webp", spritePosition: "0% 0%" },
  },
  {
    id: "countertop-blender",
    name: "Countertop blender",
    vendor: "Town Appliances",
    locality: "Nakuru CBD",
    price: 4800,
    unit: "item",
    inStock: true,
    addedAt: "2026-12-02",
    isNew: true,
    category: "electronics-appliances",
    subcategory: "home-appliances",
    image: { url: "/category-blender.webp", fit: "contain" },
  },
  ...featuredSampleProducts,
];

export function findProduct(id: string | undefined) {
  return sampleProducts.find((product) => product.id === id);
}

const priceFormat = new Intl.NumberFormat("en-KE", {
  maximumFractionDigits: 2,
});

export function formatProductAmount(price: number) {
  return priceFormat.format(price);
}

export function formatProductPrice(price: number) {
  return `KSh ${formatProductAmount(price)}`;
}
