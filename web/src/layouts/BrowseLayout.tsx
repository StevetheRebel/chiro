import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Popover } from "radix-ui";
import { Link, Outlet, useMatch } from "react-router";
import { BrowseMenuPanel, BrowseMenuTrigger } from "@/components/shared/BrowseMenu";
import { ChiroHomeLink } from "@/components/shared/ChiroHomeLink";
import { ShopperSearch } from "@/components/shared/ShopperSearch";

export function BrowseLayout() {
  const destination = useMatch("/services/*") ? "/services" : "/products";
  const errands = useMatch("/errands");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Popover.Root open={menuOpen} onOpenChange={setMenuOpen}>
        <Popover.Anchor asChild>
          <header className="border-b bg-card">
            <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-background focus:p-3">Skip to content</a>
            <div className="mx-auto grid max-w-7xl grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 px-3 py-3 sm:gap-5 sm:px-6">
              <div className="flex items-center gap-1 sm:gap-3">
                <BrowseMenuTrigger />
                <ChiroHomeLink className="w-21 sm:w-29" />
              </div>
              <ShopperSearch
                destination={errands ? "/errands" : destination}
                className="w-full sm:max-w-lg sm:justify-self-center [&_input]:px-2 [&_input]:text-xs sm:[&_input]:px-3 sm:[&_input]:text-sm"
              />
              <Link
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2 text-sm font-semibold hover:bg-accent"
                to="/cart"
                aria-label="Cart"
              >
                <ShoppingCart aria-hidden="true" className="size-5" />
                <span className="hidden sm:inline">Cart</span>
              </Link>
            </div>
          </header>
        </Popover.Anchor>
        <BrowseMenuPanel current={destination} onSelect={() => setMenuOpen(false)} />
      </Popover.Root>
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <Outlet />
      </main>
    </>
  );
}
