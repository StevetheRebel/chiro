import { PlugZap, Shirt, SprayCan, Wrench } from "lucide-react";
import { formatProductPrice } from "@/features/shopper/products";
import type { ServiceListing } from "@/features/shopper/services";
import { cn } from "@/lib/utils";

const categoryIcons = {
  "laundry-dry-cleaning": Shirt,
  "electronics-repair": Wrench,
  "home-repairs-installation": PlugZap,
  cleaning: SprayCan,
};

export function ServiceIllustration({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const Icon = categoryIcons[category as keyof typeof categoryIcons] ?? Wrench;
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative grid aspect-5/3 place-items-center overflow-hidden bg-linear-to-br from-secondary to-secondary/30 text-primary",
        className,
      )}
    >
      <span className="absolute -right-5 -bottom-7 size-28 rounded-full border-16 border-primary/5" />
      <Icon className="size-14 stroke-[1.4] sm:size-16" />
    </div>
  );
}

export function ServicePrice({ service }: { service: ServiceListing }) {
  return (
    <div className="min-w-0">
      <p className="font-heading text-lg font-bold">
        {service.startingPrice === null ? (
          "Quote after assessment"
        ) : (
          <>
            <span className="text-xs font-normal text-muted-foreground">
              From{" "}
            </span>
            {formatProductPrice(service.startingPrice)}
          </>
        )}
      </p>
      {service.startingPrice !== null && (
        <p className="text-xs text-muted-foreground">{service.priceBasis}</p>
      )}
    </div>
  );
}
