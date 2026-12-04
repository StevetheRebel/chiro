import { useId } from "react";
import { ChevronRight } from "lucide-react";
import { browseCategories } from "@/features/browse/categories";
import type { BrowseDestination } from "@/features/browse/categories";
import { CategoryPreview } from "./CategoryPreview";

type CategoryListProps = {
  destination: BrowseDestination;
  selectedCategory: string | null;
  onCategoryChange: (slug: string | null) => void;
  onSelect: () => void;
  activeSubcategory?: string | null;
  id?: string;
  hidden?: boolean;
  embedded?: boolean;
};

export function CategoryList({
  destination,
  selectedCategory,
  onCategoryChange,
  onSelect,
  activeSubcategory,
  id,
  hidden,
  embedded = false,
}: CategoryListProps) {
  const prefix = useId();

  return (
    <ul
      id={id}
      hidden={hidden}
      className={
        embedded
          ? "pointer-events-auto relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow-sm lg:min-h-90"
          : "absolute inset-x-0 z-20 max-h-[60vh] overflow-y-auto border border-t-0 bg-card shadow-md lg:max-h-none lg:overflow-visible"
      }
    >
      {browseCategories[destination].map((category) => {
        const isSelected = selectedCategory === category.slug;
        const previewId = `${prefix}-${category.slug}`;
        return (
          <li
            key={category.slug}
            className={embedded ? "lg:w-60" : "border-b last:border-b-0"}
          >
            <button
              type="button"
              aria-expanded={isSelected}
              aria-controls={isSelected ? previewId : undefined}
              onPointerEnter={(event) => {
                if (
                  event.pointerType === "mouse" &&
                  window.matchMedia("(min-width: 64rem)").matches
                ) {
                  onCategoryChange(category.slug);
                }
              }}
              onClick={(event) => {
                const desktopPointer =
                  event.detail > 0 &&
                  window.matchMedia("(min-width: 64rem) and (hover: hover)")
                    .matches;
                onCategoryChange(
                  isSelected && !desktopPointer ? null : category.slug,
                );
              }}
              className="flex min-h-11 w-full cursor-pointer items-center justify-between gap-2 px-4 text-left text-sm hover:bg-accent hover:text-accent-foreground focus-visible:-outline-offset-2 aria-expanded:bg-accent aria-expanded:text-accent-foreground"
            >
              {category.label}
              <ChevronRight
                aria-hidden="true"
                className={
                  isSelected
                    ? "size-4 shrink-0 rotate-90 lg:rotate-0"
                    : "size-4 shrink-0"
                }
              />
            </button>
            {isSelected && (
              <CategoryPreview
                id={previewId}
                category={category}
                destination={destination}
                activeSubcategory={activeSubcategory}
                onSelect={onSelect}
                embedded={embedded}
                className={
                  embedded
                    ? "lg:absolute lg:inset-y-0 lg:right-0 lg:left-60 lg:border-l"
                    : "lg:absolute lg:inset-y-0 lg:left-full lg:w-[min(calc(100vw-18rem),62rem)] lg:shadow-lg"
                }
              />
            )}
          </li>
        );
      })}
    </ul>
  );
}
