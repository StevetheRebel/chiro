import { useEffect, useState, type ReactElement, type ReactNode } from "react";
import { ArrowDownUp, Check, ListFilter, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { Button } from "@/components/ui/button";
import { sorts } from "@/features/shopper/catalogue";

function CatalogueSheet({
  title,
  trigger,
  open,
  onOpenChange,
  children,
  actions,
}: {
  title: string;
  trigger: ReactElement;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Trigger asChild>{trigger}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-ink/50 motion-safe:data-open:animate-in motion-safe:data-open:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[min(85dvh,42rem)] max-w-lg flex-col rounded-t-2xl border bg-card pb-[env(safe-area-inset-bottom)] text-card-foreground shadow-xl motion-safe:data-open:animate-in motion-safe:data-open:slide-in-from-bottom motion-safe:duration-200"
        >
          <div className="flex shrink-0 items-center justify-between gap-3 border-b px-4 py-2">
            <Dialog.Title className="font-heading text-lg font-bold">
              {title}
            </Dialog.Title>
            <Dialog.Close asChild>
              <Button
                type="button"
                variant="ghost"
                size="touch-icon"
                aria-label={`Close ${title.toLowerCase()}`}
              >
                <X aria-hidden="true" className="size-5" />
              </Button>
            </Dialog.Close>
          </div>
          <div className="min-h-0 overflow-y-auto overscroll-contain px-4 py-3">
            {children}
          </div>
          {actions && (
            <div className="flex shrink-0 gap-2 border-t p-4">{actions}</div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function MobileCatalogueActions({
  children,
  sort,
  hasFilters,
  onSort,
  onClear,
  sortOptions = sorts,
}: {
  children: ReactNode;
  sort: string;
  sortOptions?: readonly { value: string; label: string }[];
  hasFilters: boolean;
  onSort: (value: string) => void;
  onClear: () => void;
}) {
  const [sheet, setSheet] = useState<"filters" | "sort" | null>(null);

  useEffect(() => {
    if (!sheet) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setSheet(null);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [sheet]);

  return (
    <div className="sticky bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 mx-auto mb-[calc(0.75rem+env(safe-area-inset-bottom))] grid w-[calc(100%-2rem)] max-w-sm grid-cols-2 gap-1 rounded-2xl border bg-card p-1.5 shadow-lg lg:hidden">
      <CatalogueSheet
        title="Filters"
        open={sheet === "filters"}
        onOpenChange={(open) => setSheet(open ? "filters" : null)}
        trigger={
          <Button
            type="button"
            variant={hasFilters ? "secondary" : "ghost"}
            size="touch"
          >
            <ListFilter aria-hidden="true" className="size-4" /> Filters
          </Button>
        }
        actions={
          <>
            {hasFilters && (
              <Button
                type="button"
                variant="outline"
                size="touch"
                onClick={onClear}
              >
                Clear filters
              </Button>
            )}
            <Dialog.Close asChild>
              <Button type="button" size="touch" className="flex-1">
                Show results
              </Button>
            </Dialog.Close>
          </>
        }
      >
        {children}
      </CatalogueSheet>

      <CatalogueSheet
        title="Sort by"
        open={sheet === "sort"}
        onOpenChange={(open) => setSheet(open ? "sort" : null)}
        trigger={
          <Button type="button" variant="ghost" size="touch">
            <ArrowDownUp aria-hidden="true" className="size-4" /> Sort by
          </Button>
        }
      >
        <ul className="space-y-1">
          {sortOptions.map(({ value, label }) => (
            <li key={value}>
              <Dialog.Close asChild>
                <Button
                  type="button"
                  variant={value === sort ? "secondary" : "ghost"}
                  size="touch"
                  className="w-full justify-between"
                  aria-pressed={value === sort}
                  onClick={() => onSort(value)}
                >
                  {label}
                  {value === sort && (
                    <Check aria-hidden="true" className="size-4" />
                  )}
                </Button>
              </Dialog.Close>
            </li>
          ))}
        </ul>
      </CatalogueSheet>
    </div>
  );
}
