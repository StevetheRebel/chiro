import { useId, useState } from "react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { cataloguePath } from "@/features/browse/categories";
import type {
  BrowseCategory,
  BrowseDestination,
  BrowseItem,
} from "@/features/browse/categories";

const linkClass =
  "flex min-h-11 items-center rounded-md px-4 text-sm hover:bg-accent hover:text-accent-foreground focus-visible:-outline-offset-2";
const imageClass = "aspect-square w-full max-w-64 rounded-lg";

type CategoryPreviewProps = {
  id: string;
  category: BrowseCategory;
  destination: BrowseDestination;
  onSelect: () => void;
  className: string;
  embedded?: boolean;
  activeSubcategory?: string | null;
};

export function CategoryPreview({
  id,
  category,
  destination,
  onSelect,
  className,
  embedded = false,
  activeSubcategory,
}: CategoryPreviewProps) {
  const titleId = useId();
  const [preview, setPreview] = useState<BrowseItem>(
    () =>
      category.subcategories.find(({ slug }) => slug === activeSubcategory) ??
      category,
  );
  const image = preview.image;
  const overviewLink =
    category.slug === "groceries-produce"
      ? "View all groceries"
      : "View category";

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`grid overflow-hidden bg-card sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] ${embedded ? "" : "border-t lg:rounded-r-xl lg:border"} ${className}`}
    >
      <div className="min-w-0 p-4 sm:p-5 lg:p-6">
        <h2 id={titleId} className="font-heading text-lg font-semibold">
          {category.label}
        </h2>
        <ul className="mt-2">
          <li>
            <Link
              to={cataloguePath(destination, category.slug)}
              onClick={onSelect}
              onPointerEnter={() => setPreview(category)}
              onFocus={() => setPreview(category)}
              className={`${linkClass} font-semibold`}
            >
              {overviewLink}
            </Link>
          </li>
          {category.subcategories.map((subcategory) => (
            <li key={subcategory.slug}>
              <Link
                to={cataloguePath(destination, category.slug, subcategory.slug)}
                onClick={onSelect}
                onPointerEnter={() => setPreview(subcategory)}
                onFocus={() => setPreview(subcategory)}
                aria-current={
                  subcategory.slug === activeSubcategory ? "page" : undefined
                }
                className={`${linkClass} justify-between gap-2 aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground`}
              >
                {subcategory.label}
                <ChevronRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div
        className={`hidden min-w-0 grid-cols-2 items-center gap-4 p-4 sm:grid sm:p-5 lg:gap-6 lg:p-6 ${embedded ? "" : "border-l"}`}
      >
        {image?.spritePosition && (
          <div
            aria-hidden="true"
            className={`${imageClass} bg-size-[200%_200%] bg-no-repeat`}
            style={{
              backgroundImage: `url(${JSON.stringify(image.url)})`,
              backgroundPosition: image.spritePosition,
            }}
          />
        )}
        {image && !image.spritePosition && (
          <img
            src={image.url}
            alt=""
            className={`${imageClass} object-cover`}
          />
        )}
        <div
          aria-live="polite"
          className={image ? "min-w-0" : "col-span-2 min-w-0"}
        >
          <p className="font-heading text-base font-semibold lg:text-xl">
            {preview.label}
          </p>
          {preview.description && (
            <p className="mt-1 max-w-64 text-sm leading-snug text-muted-foreground">
              {preview.description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
