import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  toggleWishlistItem,
  useWishlist,
  type WishlistKind,
} from "@/features/shopper/wishlist";
import { cn } from "@/lib/utils";

export function WishlistButton({
  item,
  className,
  tabIndex,
  kind = "product",
}: {
  item: { id: string; name: string };
  className?: string;
  tabIndex?: number;
  kind?: WishlistKind;
}) {
  const saved = useWishlist(kind).includes(item.id);
  const label = saved
    ? `Remove ${item.name} from wishlist`
    : `Save ${item.name} to wishlist`;
  return (
    <Button
      type="button"
      variant="outline"
      size="touch-icon"
      tabIndex={tabIndex}
      aria-label={label}
      title={label}
      aria-pressed={saved}
      onClick={() => toggleWishlistItem(item.id, kind)}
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
