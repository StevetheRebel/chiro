import { useRef } from "react";
import { Link, useSearchParams } from "react-router";
import { ProductCard } from "@/components/shared/ProductCard";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { browseCategories } from "@/features/browse/categories";
import {
  filterCatalogue,
  filterParams,
  priceBounds,
  readCatalogueFilters,
  sorts,
} from "@/features/shopper/catalogue";
import { CatalogueFilters, type CatalogueChoice } from "./CatalogueFilters";
import { CataloguePagination } from "./CataloguePagination";
import { MobileCatalogueActions } from "./MobileCatalogueActions";

const pageSize = 12;

export function ProductsPage() {
  const [params, setParams] = useSearchParams();
  const resultsHeading = useRef<HTMLHeadingElement>(null);
  const filters = readCatalogueFilters(params);
  const products = filterCatalogue(filters);
  const totalPages = Math.max(1, Math.ceil(products.length / pageSize));
  const requestedPage = Number(params.get("page"));
  const currentPage = Number.isSafeInteger(requestedPage)
    ? Math.min(totalPages, Math.max(1, requestedPage))
    : 1;
  const firstIndex = (currentPage - 1) * pageSize;
  const pageProducts = products.slice(firstIndex, firstIndex + pageSize);
  const hasFilters = filterParams.some((param) => params.has(param));
  const category =
    filters.categories.length === 1
      ? browseCategories["/products"].find(
          ({ slug }) => slug === filters.categories[0],
        )
      : undefined;
  const subcategory = category?.subcategories.find(
    ({ slug }) => slug === filters.subcategory,
  );
  const title = filters.query
    ? `Results for “${filters.query}”`
    : (subcategory?.label ?? category?.label ?? "All products");

  function updateResults(next: URLSearchParams, replace = false) {
    next.delete("page");
    setParams(next, { replace, preventScrollReset: true });
  }

  function toggleFilter(key: CatalogueChoice, value: string) {
    const next = new URLSearchParams(params);
    if (next.has(key, value)) next.delete(key, value);
    else next.append(key, value);
    if (key === "category") next.delete("subcategory");
    updateResults(next);
  }

  function changePrice([min, max]: number[]) {
    const next = new URLSearchParams(params);
    if (min === priceBounds[0]) next.delete("minPrice");
    else next.set("minPrice", String(min));
    if (max === priceBounds[1]) next.delete("maxPrice");
    else next.set("maxPrice", String(max));
    updateResults(next, true);
  }

  function changeSort(value: string) {
    const next = new URLSearchParams(params);
    if (value === "relevance") next.delete("sort");
    else next.set("sort", value);
    updateResults(next);
  }

  function clearFilters() {
    const next = new URLSearchParams(params);
    filterParams.forEach((param) => next.delete(param));
    updateResults(next);
  }

  function returnToResults() {
    resultsHeading.current?.focus({ preventScroll: true });
    resultsHeading.current?.scrollIntoView({ block: "start" });
  }

  return (
    <>
      <section className="relative isolate grid h-40 place-items-center overflow-hidden bg-ink text-market-paper sm:h-52 lg:h-60">
        <img
          src="/shop-hero.webp"
          alt=""
          width="1920"
          height="640"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[32%_center] sm:object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/45" />
        <h1 className="font-heading text-5xl leading-none font-bold tracking-tight sm:text-6xl lg:text-7xl">
          Shop
        </h1>
      </section>

      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-6">
        <aside
          aria-label="Product filters"
          className="hidden self-start rounded-xl border bg-card p-4 lg:sticky lg:top-4 lg:block lg:max-h-[calc(100dvh-2rem)] lg:overflow-y-auto lg:scrollbar-none lg:[&::-webkit-scrollbar]:hidden"
        >
          <CatalogueFilters
            filters={filters}
            onToggle={toggleFilter}
            onPriceChange={changePrice}
          />
        </aside>

        <section aria-labelledby="shop-results-heading" className="min-w-0">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <h2
                id="shop-results-heading"
                ref={resultsHeading}
                tabIndex={-1}
                className="scroll-mt-4 font-heading text-2xl font-bold wrap-anywhere"
              >
                {title}
              </h2>
              <p role="status" className="mt-1 text-sm text-muted-foreground">
                {totalPages > 1
                  ? `Showing ${firstIndex + 1}–${firstIndex + pageProducts.length} of ${products.length} sample products`
                  : `${products.length} sample ${products.length === 1 ? "product" : "products"}`}
              </p>
            </div>
            <div className="hidden flex-wrap items-end gap-2 lg:flex">
              {hasFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="touch"
                  onClick={clearFilters}
                >
                  Clear filters
                </Button>
              )}
              <div className="grid gap-1 text-sm font-semibold">
                <span id="shop-sort-label">Sort by</span>
                <Select value={filters.sort} onValueChange={changeSort}>
                  <SelectTrigger
                    className="min-h-11 min-w-40 bg-card font-normal"
                    aria-labelledby="shop-sort-label"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper" align="end">
                    {sorts.map(({ value, label }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {products.length ? (
            <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
              {pageProducts.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} catalogueSearch={params.toString()} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="rounded-xl border bg-card p-5">
              <p className="text-muted-foreground">
                No sample products match your search or filters.
              </p>
              <Button asChild variant="outline" size="touch" className="mt-3">
                <Link to="/products">Browse all products</Link>
              </Button>
            </div>
          )}
          {totalPages > 1 && (
            <CataloguePagination
              currentPage={currentPage}
              totalPages={totalPages}
              params={params}
              onPageChange={returnToResults}
            />
          )}
        </section>
      </div>

      <MobileCatalogueActions
        sort={filters.sort}
        hasFilters={hasFilters}
        onSort={changeSort}
        onClear={clearFilters}
      >
        <CatalogueFilters
          filters={filters}
          onToggle={toggleFilter}
          onPriceChange={changePrice}
        />
      </MobileCatalogueActions>
    </>
  );
}
