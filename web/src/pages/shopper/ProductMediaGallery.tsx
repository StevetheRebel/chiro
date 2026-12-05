import { Play } from "lucide-react";
import { useState } from "react";
import { ProductPhoto } from "@/components/shared/ProductPhoto";
import { Button } from "@/components/ui/button";
import type { ProductMedia, SampleProduct } from "@/features/shopper/products";

const mediaLimit = 6;

export function ProductMediaGallery({ product }: { product: SampleProduct }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const items: readonly ProductMedia[] = product.media?.length
    ? product.media.slice(0, mediaLimit)
    : product.image ? [{ kind: "image", image: product.image }] : [];
  const selectedIndex = Math.min(activeIndex, Math.max(0, items.length - 1));
  const active = items[selectedIndex];

  return (
    <section aria-label="Product media" className="min-w-0 rounded-xl border bg-card p-2 sm:p-3">
      {active?.kind === "video" ? (
        <video
          key={selectedIndex}
          aria-label={active.label ?? `Video of ${product.name}`}
          src={active.url}
          poster={active.poster}
          controls
          playsInline
          preload="none"
          className="aspect-5/4 w-full rounded-lg bg-ink object-contain"
        >
          {active.captions && (
            <track kind="captions" src={active.captions.url} srcLang={active.captions.language} label={active.captions.label} />
          )}
        </video>
      ) : (
        <ProductPhoto image={active?.image} label={active?.label ?? product.name} eager className="aspect-5/4 w-full rounded-lg" />
      )}

      {items.length > 0 && (
        <ul aria-label="Media thumbnails" className="mt-2 flex min-h-12 gap-2 overflow-x-auto rounded-md p-1 sm:mt-3">
          {items.map((item, index) => (
            <li key={index}>
              <Button
                type="button"
                variant="outline"
                size="touch-icon"
                aria-label={`Show ${item.kind === "video" ? "video" : "photo"} ${index + 1} of ${items.length}`}
                aria-pressed={index === selectedIndex}
                onClick={() => setActiveIndex(index)}
                className="relative overflow-hidden border-border bg-muted p-0 aria-pressed:border-ring aria-pressed:ring-2 aria-pressed:ring-ring/45 sm:size-15"
              >
                {item.kind === "image" ? (
                  <ProductPhoto image={item.image} className="size-full rounded-md" />
                ) : (
                  <>
                    {item.poster && <img src={item.poster} loading="lazy" alt="" className="size-full object-cover" />}
                    <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-ink/45 text-market-paper">
                      <Play className="size-4 fill-current" />
                    </span>
                  </>
                )}
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
