import { FilterChoices, PriceRangeFilter } from "./CatalogueFilters";
import { ratings } from "@/features/shopper/catalogue";
import {
  readServiceFilters,
  serviceCategories,
  serviceModes,
  servicePriceBounds,
} from "@/features/shopper/services";

export type ServiceChoice = "category" | "rating" | "mode";

export function ServiceFilters({
  filters,
  onToggle,
  onPriceChange,
}: {
  filters: ReturnType<typeof readServiceFilters>;
  onToggle: (key: ServiceChoice, value: string) => void;
  onPriceChange: (values: number[]) => void;
}) {
  return (
    <div className="space-y-5">
      <FilterChoices
        legend="Categories"
        defaultOpen
        options={serviceCategories}
        selected={filters.categories}
        onToggle={(value) => onToggle("category", value)}
      />
      <PriceRangeFilter
        title="Starting price"
        price={filters.price}
        bounds={servicePriceBounds}
        onPriceChange={onPriceChange}
      />
      <p className="text-xs leading-relaxed text-muted-foreground">
        Filter advertised starting prices. Units vary by service; confirm the
        full quote with the provider. Quote-only listings are excluded when a
        budget is selected.
      </p>
      <div className="border-t pt-4">
        <FilterChoices
          legend="Review rating"
          showStars
          options={ratings}
          selected={filters.ratings}
          onToggle={(value) => onToggle("rating", value)}
        />
      </div>
      <div className="border-t pt-4">
        <FilterChoices
          legend="Service options"
          options={serviceModes}
          selected={filters.modes}
          onToggle={(value) => onToggle("mode", value)}
        />
      </div>
    </div>
  );
}
