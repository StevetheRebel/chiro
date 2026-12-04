import fixture from "./categories.fixture.json";

export type BrowseDestination = "/products" | "/services";

type BrowseImage = { url: string; spritePosition?: string };
export type BrowseItem = {
  label: string;
  slug: string;
  description?: string;
  image?: BrowseImage;
};
export type BrowseCategory = BrowseItem & {
  subcategories: readonly BrowseItem[];
};

export const browseCategories: Record<
  BrowseDestination,
  readonly BrowseCategory[]
> = {
  "/products": fixture.products,
  "/services": fixture.services,
};

export function cataloguePath(
  destination: BrowseDestination,
  category: string,
  subcategory?: string,
) {
  const filters = new URLSearchParams({ category });
  if (subcategory) filters.set("subcategory", subcategory);
  return { pathname: destination, search: `?${filters}` };
}
