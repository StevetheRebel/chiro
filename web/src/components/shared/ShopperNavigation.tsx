import { CircleUserRound, Handbag, Phone, ShoppingCart } from "lucide-react";
import { Link, NavLink } from "react-router";

import { CategoryNavigation } from "./CategoryNavigation";
import { ChiroHomeLink } from "./ChiroHomeLink";
import { ShopperSearch } from "./ShopperSearch";

const mainLinks = [
  { label: "Shop products", compact: "Shop", to: "/products" },
  { label: "Find services", compact: "Services", to: "/services" },
  { label: "Hire a tasker", compact: "Errands", to: "/errands" },
  { label: "Sell on Chiro", compact: null, to: "/sell" },
];

export function ShopperNavigation() {
  return (
    <header>
      <a
        className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-background focus:p-3 focus:text-foreground"
        href="#main-content"
      >
        Skip to content
      </a>

      <div className="bg-forest text-market-paper">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-2 px-4 sm:gap-x-4 sm:px-6">
          <span className="inline-flex min-h-8 items-center gap-2 text-xs font-semibold sm:min-h-11 sm:text-sm">
            <Phone aria-hidden="true" className="size-4" />
            Shopping helpline
          </span>
          <nav
            aria-label="Account and support"
            className="ml-auto flex flex-wrap justify-end gap-x-2 sm:gap-x-6"
          >
            <Link
              className="hidden md:inline-flex min-h-11 items-center text-sm hover:underline focus-visible:outline-market-paper"
              to="/help"
            >
              Help &amp; support
            </Link>
            <Link
              className="inline-flex min-h-11 items-center gap-1 text-sm hover:underline focus-visible:outline-market-paper sm:gap-2"
              to="/account/orders"
            >
              My orders
              <Handbag aria-hidden="true" className="size-4 shrink-0" />
            </Link>
            <Link
              className="inline-flex min-h-11 items-center gap-1 text-sm hover:underline focus-visible:outline-market-paper sm:gap-2"
              to="/sign-in"
            >
              Sign in
              <CircleUserRound aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          </nav>
        </div>
      </div>

      <div className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 px-4 py-3 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-x-8 sm:px-6">
          <ChiroHomeLink />

          <ShopperSearch
            destination="/products"
            className="col-span-2 row-start-2 mx-auto w-full max-w-xl sm:col-span-1 sm:col-start-2 sm:row-start-1"
          />

          <Link
            className="col-start-2 row-start-1 inline-flex min-h-11 items-center gap-2 px-2 font-semibold hover:underline sm:col-start-3"
            to="/cart"
          >
            <ShoppingCart aria-hidden="true" className="size-5" />
            Cart
          </Link>
        </div>
      </div>

      <nav aria-label="Marketplace" className="border-b bg-card">
        <div className="mx-auto grid max-w-7xl grid-cols-3 px-4 sm:px-6 md:grid-cols-4 lg:grid-cols-[15rem_repeat(4,minmax(0,1fr))]">
          <CategoryNavigation />

          {mainLinks.map(({ label, compact, to }) => (
            <NavLink
              key={to}
              to={to}
              className={`min-h-12 items-center justify-center px-1 text-center text-sm font-semibold hover:bg-accent hover:text-accent-foreground aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground sm:px-3 ${compact ? "flex" : "hidden md:flex"}`}
            >
              {compact && <span className="md:hidden">{compact}</span>}
              <span className={compact ? "hidden md:inline" : undefined}>
                {label}
              </span>
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
