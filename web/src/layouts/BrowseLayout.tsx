import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Popover } from "radix-ui";
import { Link, Outlet, useMatch } from "react-router";
import {
  BrowseMenuPanel,
  BrowseMenuTrigger,
} from "@/components/shared/BrowseMenu";
import { ChiroHomeLink } from "@/components/shared/ChiroHomeLink";
import { MobileShopperSearch } from "@/components/shared/MobileShopperSearch";
import { ShopperSearch } from "@/components/shared/ShopperSearch";
import { MarketplaceFooter } from "@/pages/shopper/MarketplaceFooter";

export function BrowseLayout() {
  const isShop = useMatch("/products") !== null;
  const isProductDetail = useMatch("/products/:productId") !== null;
  const destination = useMatch("/services/*") ? "/services" : "/products";
  const searchDestination = useMatch("/errands") ? "/errands" : destination;
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Popover.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Popover.Anchor asChild>
          <header className="border-b bg-card">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-background focus:p-3"
            >
              Skip to content
            </a>
            <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-2 px-4 py-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-5 sm:px-6">
              <div className="flex items-center gap-2 sm:gap-3">
                <BrowseMenuTrigger />
                <ChiroHomeLink className="w-24 sm:w-29" />
              </div>
              <ShopperSearch
                destination={searchDestination}
                className="hidden w-full max-w-lg justify-self-center sm:block"
              />
              <div className="flex items-center gap-1">
                <MobileShopperSearch destination={searchDestination} />
                <Link
                  className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2 text-sm font-semibold hover:bg-accent"
                  to="/cart"
                  aria-label="Cart"
                >
                  <ShoppingCart aria-hidden="true" className="size-5" />
                  <span className="hidden sm:inline">Cart</span>
                </Link>
              </div>
            </div>
          </header>
        </Popover.Anchor>
        <BrowseMenuPanel
          current={destination}
          className="pointer-events-auto border-b bg-card shadow-md"
          onSelect={() => setMenuOpen(false)}
        />
      </Popover.Root>
      <main
        id="main-content"
        tabIndex={-1}
        className={isShop ? undefined : "mx-auto max-w-7xl px-4 py-10 sm:px-6"}
      >
        <Outlet />
      </main>
      {(isShop || isProductDetail) && <MarketplaceFooter />}
    </>
  );
}
