import { Heart } from "lucide-react";
import { Link, useLocation } from "react-router";
import { useSession } from "@/features/auth/session";
import { useWishlistCount } from "@/features/shopper/wishlist";
import { cn } from "@/lib/utils";
import type { ComponentProps } from "react";

export function WishlistNavigationLink({
  className,
  showLabel = false,
  ...props
}: Omit<ComponentProps<typeof Link>, "to"> & { showLabel?: boolean }) {
  const count = useWishlistCount();
  const { pathname } = useLocation();
  const serviceTab = pathname.startsWith("/services") ? "?tab=services" : "";
  const session = useSession();
  return (
    <Link
      {...props}
      to={(session ? "/account/wishlist" : "/wishlist") + serviceTab}
      aria-label={
        "Wishlist" +
        (count ? `, ${count} saved ${count === 1 ? "item" : "items"}` : "")
      }
      className={cn(
        "inline-flex min-h-11 min-w-11 items-center justify-center gap-3 rounded-md hover:bg-accent",
        className,
      )}
    >
      <span className="relative grid size-6 place-items-center">
        <Heart aria-hidden="true" className="size-5" />
        {count > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-1 -right-1.5 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-clay px-0.5 text-[10px] font-bold text-white ring-2 ring-card"
          >
            {count > 99 ? "99+" : count}
          </span>
        )}
      </span>
      {showLabel && <span>Wishlist</span>}
    </Link>
  );
}
