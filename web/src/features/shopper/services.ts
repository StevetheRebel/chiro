import fixture from "./services.fixture.json";
import { browseCategories } from "@/features/browse/categories";
import { ratings } from "./catalogue";

export type ServiceListing = {
  id: string;
  name: string;
  category: string;
  subcategory: string;
  provider: {
    id: string;
    businessName: string;
    ownerName: string;
    locality: string;
  };
  startingPrice: number | null;
  priceBasis: string;
  modes: readonly string[];
  rating: { score: number; count: number };
  addedAt: string;
  included: readonly string[];
  description: string;
};

export const sampleServices: readonly ServiceListing[] = fixture;
export function findService(id: string | undefined) {
  return sampleServices.find((service) => service.id === id);
}
export const serviceCategories = browseCategories["/services"].map(
  ({ slug, label }) => ({ value: slug, label }),
);
export const serviceModes = [
  { value: "home-visit", label: "Home visits" },
  { value: "drop-off", label: "Drop-off" },
  { value: "pickup", label: "Pickup available" },
] as const;
export const serviceSorts = [
  { value: "relevance", label: "Relevance" },
  { value: "price-asc", label: "Starting price: low to high" },
  { value: "price-desc", label: "Starting price: high to low" },
  { value: "rating", label: "Highest rated" },
  { value: "newest", label: "Newest first" },
] as const;
export const servicePriceBounds: [number, number] = [0, 5000];
export const serviceFilterParams = [
  "category",
  "subcategory",
  "rating",
  "mode",
  "minPrice",
  "maxPrice",
];

export function readServiceFilters(params: URLSearchParams) {
  const selections = (key: string, options: readonly { value: string }[]) => [
    ...new Set(
      params
        .getAll(key)
        .filter((value) => options.some((option) => option.value === value)),
    ),
  ];
  function price(key: string, fallback: number) {
    const value = params.get(key)?.trim();
    const number = value ? Number(value) : fallback;
    return Number.isFinite(number)
      ? Math.max(0, Math.min(servicePriceBounds[1], Math.round(number)))
      : fallback;
  }
  const min = price("minPrice", servicePriceBounds[0]);
  const max = price("maxPrice", servicePriceBounds[1]);
  return {
    query: params.get("q")?.trim() ?? "",
    categories: selections("category", serviceCategories),
    subcategory: params.get("subcategory"),
    ratings: selections("rating", ratings),
    modes: selections("mode", serviceModes),
    price: [Math.min(min, max), Math.max(min, max)] as [number, number],
    sort:
      serviceSorts.find(({ value }) => value === params.get("sort"))?.value ??
      "relevance",
  };
}

export function filterServices(filters: ReturnType<typeof readServiceFilters>) {
  const query = filters.query.toLowerCase();
  const budgetActive =
    filters.price[0] !== servicePriceBounds[0] ||
    filters.price[1] !== servicePriceBounds[1];
  const ranked = sampleServices
    .map((service) => {
      const category = browseCategories["/services"].find(
        ({ slug }) => slug === service.category,
      );
      const text =
        `${service.name} ${service.description} ${service.provider.businessName} ${service.provider.ownerName} ${service.provider.locality} ${category?.label ?? ""}`.toLowerCase();
      const name = service.name.toLowerCase();
      const score = !query
        ? 1
        : name === query
          ? 4
          : name.startsWith(query)
            ? 3
            : name.includes(query)
              ? 2
              : text.includes(query)
                ? 1
                : 0;
      return { service, score };
    })
    .filter(
      ({ service, score }) =>
        score > 0 &&
        (!filters.categories.length ||
          filters.categories.includes(service.category)) &&
        (!filters.subcategory || filters.subcategory === service.subcategory) &&
        (!filters.ratings.length ||
          filters.ratings.includes(String(Math.floor(service.rating.score)))) &&
        (!filters.modes.length ||
          filters.modes.some((mode) => service.modes.includes(mode))) &&
        (service.startingPrice === null
          ? !budgetActive
          : service.startingPrice >= filters.price[0] &&
            service.startingPrice <= filters.price[1]),
    );
  ranked.sort((a, b) => {
    if (filters.sort === "price-asc" || filters.sort === "price-desc") {
      if (a.service.startingPrice === null)
        return b.service.startingPrice === null ? 0 : 1;
      if (b.service.startingPrice === null) return -1;
      return filters.sort === "price-asc"
        ? a.service.startingPrice - b.service.startingPrice
        : b.service.startingPrice - a.service.startingPrice;
    }
    if (filters.sort === "rating")
      return b.service.rating.score - a.service.rating.score;
    if (filters.sort === "newest")
      return Date.parse(b.service.addedAt) - Date.parse(a.service.addedAt);
    return b.score - a.score;
  });
  return ranked.map(({ service }) => service);
}
