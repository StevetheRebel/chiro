import { Link, Outlet } from "react-router";
import { ChiroHomeLink } from "@/components/shared/ChiroHomeLink";

type ShopperFlowLayoutProps = {
  section?: "Sell on Chiro";
};

export function ShopperFlowLayout({ section }: ShopperFlowLayoutProps) {
  return (
    <>
      <header className="border-b bg-card text-card-foreground">
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-background focus:p-3 focus:text-foreground">Skip to content</a>
        <div className="mx-auto flex min-h-16 max-w-5xl flex-wrap items-center justify-between gap-x-4 px-4 sm:px-6">
          <div className="flex min-w-0 flex-wrap items-center gap-x-3">
            <ChiroHomeLink />
            {section && <span className="border-l pl-3 font-heading text-sm font-semibold">{section}</span>}
          </div>
          {section && (
            <nav aria-label={`${section} navigation`} className="flex items-center gap-3 text-sm font-semibold sm:gap-5">
              <Link to="/sign-in" className="inline-flex min-h-11 items-center hover:underline">
                Sign in
              </Link>
            </nav>
          )}
        </div>
      </header>
      <main id="main-content" tabIndex={-1} className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <Outlet />
      </main>
    </>
  );
}
