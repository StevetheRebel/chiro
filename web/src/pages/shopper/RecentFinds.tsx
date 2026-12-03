import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ProductCard } from "@/components/shared/ProductCard";
import { Button } from "@/components/ui/button";
import { sampleProducts } from "@/features/shopper/products";
import { getRecentProducts } from "@/features/shopper/recentProducts";

const homepageLimit = 4;

export function RecentFinds({ fullPage = false }: { fullPage?: boolean }) {
  const [recentProducts] = useState(() =>
    getRecentProducts(fullPage ? undefined : homepageLimit),
  );
  const showSamples = !fullPage && !recentProducts.length;
  const products = showSamples
    ? sampleProducts.slice(0, homepageLimit)
    : recentProducts;
  const Heading = fullPage ? "h1" : "h2";

  return (
    <section
      aria-labelledby="recent-finds-title"
      className={fullPage ? undefined : "mt-8 border-t pt-6 sm:mt-10"}
    >
      <div className="mb-1 flex flex-wrap items-center justify-between gap-x-4">
        <Heading
          id="recent-finds-title"
          className="font-heading text-2xl font-bold sm:text-3xl"
        >
          Your Recent Finds
        </Heading>
        <Button
          asChild
          variant="marketplace"
          size="touch"
          className="rounded-full"
        >
          <Link
            to={fullPage || showSamples ? "/products" : "/recent"}
            aria-label={showSamples ? "See all sample products" : undefined}
          >
            {fullPage ? "Browse products" : "See all"}
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </Button>
      </div>
      {showSamples && (
        <p className="mb-4 text-sm text-muted-foreground capitalize">
          products
        </p>
      )}
      {products.length ? (
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4 md:px-5">
          {products.map((product) => (
            <li key={product.id}>
              <ProductCard product={product} headingLevel={fullPage ? 2 : 3} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted-foreground">
          Products you open will appear here.
        </p>
      )}
    </section>
  );
}
