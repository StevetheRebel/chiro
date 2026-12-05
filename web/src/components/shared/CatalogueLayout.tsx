import type { ReactNode, Ref } from "react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MobileCatalogueActions } from "@/pages/shopper/MobileCatalogueActions";

export type CatalogueSortOption = { value: string; label: string };

export function CatalogueHero({
  title,
  description,
  image,
  children,
}: {
  title: string;
  description?: string;
  image?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate grid min-h-40 place-items-center overflow-hidden bg-forest px-4 py-8 text-market-paper sm:min-h-52 lg:min-h-60">
      {image && (
        <img
          src={image}
          alt=""
          width="1920"
          height="640"
          fetchPriority="high"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[32%_center] sm:object-center"
        />
      )}
      {children}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/45" />
      <div className="relative text-center">
        <h1 className="font-heading text-4xl leading-tight font-bold tracking-tight sm:text-6xl lg:text-7xl">
          {title}
        </h1>
        {description && (
          <p className="mx-auto mt-3 max-w-xl text-sm text-market-paper/90 sm:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

export function CatalogueLayout({
  hero,
  filters,
  filterLabel,
  headingId,
  headingRef,
  title,
  resultSummary,
  sort,
  sortOptions,
  onSort,
  hasFilters,
  onClear,
  pagination,
  children,
}: {
  hero: ReactNode;
  filters: ReactNode;
  filterLabel: string;
  headingId: string;
  headingRef: Ref<HTMLHeadingElement>;
  title: string;
  resultSummary: ReactNode;
  sort: string;
  sortOptions: readonly CatalogueSortOption[];
  onSort: (value: string) => void;
  hasFilters: boolean;
  onClear: () => void;
  pagination?: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      {hero}
      <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-6">
        <aside
          aria-label={filterLabel}
          className="hidden self-start rounded-xl border bg-card p-4 lg:sticky lg:top-24 lg:block lg:max-h-[calc(100dvh-7rem)] lg:overflow-y-auto lg:scrollbar-none lg:[&::-webkit-scrollbar]:hidden"
        >
          {filters}
        </aside>
        <section aria-labelledby={headingId} className="min-w-0">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <h2
                id={headingId}
                ref={headingRef}
                tabIndex={-1}
                className="scroll-mt-28 font-heading text-2xl font-bold wrap-anywhere"
              >
                {title}
              </h2>
              <div role="status" className="mt-1 text-sm text-muted-foreground">
                {resultSummary}
              </div>
            </div>
            <div className="hidden flex-wrap items-end gap-2 lg:flex">
              {hasFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="touch"
                  onClick={onClear}
                >
                  Clear filters
                </Button>
              )}
              <div className="grid gap-1 text-sm font-semibold">
                <span id={headingId + "-sort"}>Sort by</span>
                <Select value={sort} onValueChange={onSort}>
                  <SelectTrigger
                    aria-labelledby={headingId + "-sort"}
                    className="min-h-11 min-w-40 bg-card font-normal"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent position="popper" align="end">
                    {sortOptions.map(({ value, label }) => (
                      <SelectItem key={value} value={value}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          {children}
          {pagination}
        </section>
      </div>
      <MobileCatalogueActions
        sort={sort}
        sortOptions={sortOptions}
        hasFilters={hasFilters}
        onSort={onSort}
        onClear={onClear}
      >
        {filters}
      </MobileCatalogueActions>
    </>
  );
}
