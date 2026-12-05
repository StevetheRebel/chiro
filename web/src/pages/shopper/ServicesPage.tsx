import { useRef } from "react";
import { Link, useSearchParams } from "react-router";
import { PlugZap, Shirt, SprayCan, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  CatalogueHero,
  CatalogueLayout,
} from "@/components/shared/CatalogueLayout";
import { ServiceCard } from "@/components/shared/ServiceCard";
import { browseCategories } from "@/features/browse/categories";
import {
  filterServices,
  readServiceFilters,
  serviceFilterParams,
  servicePriceBounds,
  serviceSorts,
} from "@/features/shopper/services";
import { CataloguePagination } from "./CataloguePagination";
import { ServiceFilters, type ServiceChoice } from "./ServiceFilters";

const pageSize = 12;

export default function ServicesPage() {
  const [params, setParams] = useSearchParams();
  const heading = useRef<HTMLHeadingElement>(null);
  const filters = readServiceFilters(params);
  const services = filterServices(filters);
  const totalPages = Math.max(1, Math.ceil(services.length / pageSize));
  const requestedPage = Number(params.get("page"));
  const page = Number.isSafeInteger(requestedPage)
    ? Math.max(1, Math.min(totalPages, requestedPage))
    : 1;
  const start = (page - 1) * pageSize;
  const category =
    filters.categories.length === 1
      ? browseCategories["/services"].find(
          ({ slug }) => slug === filters.categories[0],
        )
      : undefined;
  const subcategory = category?.subcategories.find(
    ({ slug }) => slug === filters.subcategory,
  );
  const title = filters.query
    ? `Results for “${filters.query}”`
    : (subcategory?.label ??
      category?.label ??
      "Services in your neighbourhood");
  const hasFilters = serviceFilterParams.some((key) => params.has(key));
  function update(next: URLSearchParams, replace = false) {
    next.delete("page");
    setParams(next, { replace, preventScrollReset: true });
  }
  function toggle(key: ServiceChoice, value: string) {
    const next = new URLSearchParams(params);
    if (next.has(key, value)) next.delete(key, value);
    else next.append(key, value);
    if (key === "category") next.delete("subcategory");
    update(next);
  }
  function changePrice([min, max]: number[]) {
    const next = new URLSearchParams(params);
    if (min === servicePriceBounds[0]) next.delete("minPrice");
    else next.set("minPrice", String(min));
    if (max === servicePriceBounds[1]) next.delete("maxPrice");
    else next.set("maxPrice", String(max));
    update(next, true);
  }
  function changeSort(value: string) {
    const next = new URLSearchParams(params);
    if (value === "relevance") next.delete("sort");
    else next.set("sort", value);
    update(next);
  }
  function clear() {
    const next = new URLSearchParams(params);
    serviceFilterParams.forEach((key) => next.delete(key));
    update(next);
  }
  function showAll() {
    setParams({});
  }

  return (
    <CatalogueLayout
      hero={
        <CatalogueHero
          title="Find services"
          description="Laundry, repairs, installations and cleaning from people in your community."
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 flex items-center justify-around gap-8 opacity-15"
          >
            {[Shirt, Wrench, PlugZap, SprayCan].map((Icon, index) => (
              <Icon
                key={index}
                className="size-28 shrink-0 -rotate-12 sm:size-36"
              />
            ))}
          </div>
        </CatalogueHero>
      }
      filters={
        <ServiceFilters
          filters={filters}
          onToggle={toggle}
          onPriceChange={changePrice}
        />
      }
      filterLabel="Service filters"
      headingId="service-results-heading"
      headingRef={heading}
      title={title}
      resultSummary={
        <>
          {services.length
            ? `Showing ${start + 1}–${Math.min(start + pageSize, services.length)} of ${services.length} sample services`
            : "No matching services"}
          <p className="mt-1 text-xs">
            Fictional providers and indicative prices for this preview. Booking
            is not yet available.
          </p>
          <Link
            to="/service-requests"
            className="mt-2 inline-block text-sm font-semibold text-primary underline"
          >
            Your service requests &amp; drafts
          </Link>
        </>
      }
      sort={filters.sort}
      sortOptions={serviceSorts}
      onSort={changeSort}
      hasFilters={hasFilters}
      onClear={clear}
      pagination={
        totalPages > 1 && (
          <CataloguePagination
            label="Service pages"
            currentPage={page}
            totalPages={totalPages}
            params={params}
            onPageChange={() => {
              heading.current?.focus({ preventScroll: true });
              heading.current?.scrollIntoView({ block: "start" });
            }}
          />
        )
      }
    >
      {services.length ? (
        <ul
          aria-label="Available services"
          className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4"
        >
          {services.slice(start, start + pageSize).map((service) => (
            <li key={service.id} className="min-w-0">
              <ServiceCard
                service={service}
                catalogueSearch={params.toString()}
              />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-xl border bg-card p-5">
          <h3 className="font-heading text-lg font-bold">
            No services match this search
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Try another service, provider or neighbourhood, or remove a filter.
          </p>
          <Button
            type="button"
            variant="outline"
            size="touch"
            className="mt-4"
            onClick={showAll}
          >
            Browse all services
          </Button>
        </div>
      )}
    </CatalogueLayout>
  );
}
