import { useState } from "react";
import type { ReactNode } from "react";
import { Menu } from "lucide-react";
import { Popover } from "radix-ui";
import { Link, useSearchParams } from "react-router";
import { browseCategories } from "@/features/browse/categories";
import type { BrowseDestination } from "@/features/browse/categories";
import { cn } from "@/lib/utils";

import { CategoryList } from "./CategoryList";

const sections = [
  { label: "Products", path: "/products" },
  { label: "Services", path: "/services" },
] as const;

function BrowseChoices({
  current,
  onSelect,
  showSectionControls,
}: {
  current: BrowseDestination;
  onSelect: () => void;
  showSectionControls: boolean;
}) {
  const [searchParams] = useSearchParams();
  const activeCategory = searchParams.get("category");
  const activeSubcategory = searchParams.get("subcategory");
  const [section, setSection] = useState(current);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    browseCategories[current].find(({ slug }) => slug === activeCategory)
      ?.slug ??
      browseCategories[current][0]?.slug ??
      null,
  );
  const sectionLabel = section === "/products" ? "products" : "services";

  function changeSection(path: BrowseDestination) {
    if (path === section) return;
    setSection(path);
    setSelectedCategory(browseCategories[path][0]?.slug ?? null);
  }

  return (
    <nav
      aria-label="Marketplace categories"
      className="mx-auto max-w-7xl px-4 py-3 sm:px-6"
    >
      {showSectionControls && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div
            className="pointer-events-auto relative isolate grid flex-1 basis-40 grid-cols-2 rounded-xl border border-input p-1 sm:w-72 sm:flex-none"
            role="group"
            aria-label="Browse section"
          >
            <span
              aria-hidden="true"
              className={`absolute inset-y-1 left-1 -z-10 w-[calc(50%-0.25rem)] rounded-lg bg-secondary shadow-[0_2px_4px_#202c2633,inset_0_1px_0_#ffffffb3] motion-safe:transition-transform motion-safe:duration-250 motion-safe:ease-out dark:shadow-md ${section === "/services" ? "translate-x-full" : "translate-x-0"}`}
            />
            {sections.map(({ label, path }) => (
              <button
                key={path}
                type="button"
                aria-pressed={section === path}
                onClick={() => changeSection(path)}
                className="min-h-11 cursor-pointer rounded-lg px-3 text-sm font-semibold hover:underline focus-visible:-outline-offset-2 aria-pressed:text-secondary-foreground"
              >
                {label}
              </button>
            ))}
          </div>

          <Popover.Close asChild>
            <Link
              to={section}
              className="pointer-events-auto flex min-h-11 shrink-0 items-center px-2 text-sm font-semibold underline underline-offset-4"
            >
              View all {sectionLabel}
            </Link>
          </Popover.Close>
        </div>
      )}
      <CategoryList
        key={section}
        destination={section}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        activeSubcategory={
          section === current && selectedCategory === activeCategory
            ? activeSubcategory
            : null
        }
        onSelect={onSelect}
        embedded
      />
    </nav>
  );
}

export function BrowseMenuTrigger({ className = "" }: { className?: string }) {
  return (
    <Popover.Trigger asChild>
      <button
        type="button"
        aria-label="Browse menu"
        className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-lg border hover:bg-accent hover:text-accent-foreground aria-expanded:bg-ink aria-expanded:text-market-paper ${className}`}
      >
        <Menu aria-hidden="true" className="size-5" />
      </button>
    </Popover.Trigger>
  );
}

export function BrowseMenuPanel({
  current,
  onSelect,
  children,
  className = "",
  showSectionControls = true,
}: {
  current: BrowseDestination;
  onSelect: () => void;
  children?: ReactNode;
  className?: string;
  showSectionControls?: boolean;
}) {
  return (
    <Popover.Portal>
      <Popover.Content
        aria-label={
          showSectionControls
            ? "Browse products and services"
            : "Browse marketplace"
        }
        align="start"
        avoidCollisions={false}
        className={cn(
          "pointer-events-none z-30 max-h-(--radix-popover-content-available-height) w-(--radix-popover-trigger-width) overflow-y-auto",
          className,
        )}
      >
        {children}
        <BrowseChoices
          key={current}
          current={current}
          onSelect={onSelect}
          showSectionControls={showSectionControls}
        />
      </Popover.Content>
    </Popover.Portal>
  );
}
