import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toggleWishlistItem, useWishlist } from "@/features/shopper/wishlist";
import { cn } from "@/lib/utils";

export function WishlistButton({
  product,
  className,
  tabIndex,
}: {
  product: { id: string; name: string };
  className?: string;
  tabIndex?: number;
}) {
  const saved = useWishlist().includes(product.id);
  const label = saved
    ? `Remove ${product.name} from wishlist`
    : `Save ${product.name} to wishlist`;
  return (
    <Button
      type="button"
      variant="outline"
      size="touch-icon"
      tabIndex={tabIndex}
      aria-label={label}
      title={label}
      aria-pressed={saved}
      onClick={() => toggleWishlistItem(product.id)}
      className={cn(
        "relative z-10 shrink-0 rounded-full bg-card/95 shadow-sm",
        saved && "text-primary",
        className,
      )}
    >
      <Heart
        aria-hidden="true"
        className={cn("size-5", saved && "fill-current")}
      />
    </Button>
  );
}
