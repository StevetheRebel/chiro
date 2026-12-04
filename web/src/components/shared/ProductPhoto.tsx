import { ImageOff } from "lucide-react";
import type { ProductSummary } from "@/features/shopper/products";
import { cn } from "@/lib/utils";

export function ProductPhoto({
  image,
  label,
  className,
  eager = false,
}: {
  image: ProductSummary["image"];
  label?: string;
  className?: string;
  eager?: boolean;
}) {
  const backgroundLabel = image?.spritePosition ? label : undefined;

  return (
    <div
      aria-hidden={!label || undefined}
      role={backgroundLabel ? "img" : undefined}
      aria-label={backgroundLabel}
      className={cn("relative overflow-hidden bg-muted", className)}
    >
      {image?.spritePosition ? (
        <div
          className="absolute inset-x-0 top-1/2 aspect-square -translate-y-1/2 bg-size-[200%_200%] bg-no-repeat"
          style={{
            backgroundImage: `url(${JSON.stringify(image.url)})`,
            backgroundPosition: image.spritePosition,
          }}
        />
      ) : image ? (
        <img
          src={image.url}
          alt={label ?? ""}
          loading={eager ? "eager" : "lazy"}
          className={cn(
            "h-full w-full",
            image.fit === "contain" ? "object-contain" : "object-cover",
          )}
        />
      ) : (
        <div className="absolute inset-0 grid place-content-center justify-items-center gap-2 text-muted-foreground">
          <ImageOff aria-hidden="true" className="size-7" />
          {label && <span className="text-sm">No product photo available</span>}
        </div>
      )}
    </div>
  );
}
