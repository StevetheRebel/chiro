import { ImageOff, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  formatProductAmount,
  formatProductPrice,
} from "@/features/shopper/products";
import type { ProductSummary } from "@/features/shopper/products";

type ProductCardProps = {
  product: ProductSummary;
  onAddToCart?: (productId: string) => void;
  headingLevel?: 2 | 3 | 4;
  actionTabIndex?: number;
};

export function ProductCard({
  product,
  onAddToCart,
  headingLevel = 3,
  actionTabIndex,
}: ProductCardProps) {
  const { image, rating } = product;
  const Heading = `h${headingLevel}` as const;
  const previousPrice =
    product.previousPrice && product.previousPrice > product.price
      ? product.previousPrice
      : undefined;

  return (
    <article className="lift-on-hover group relative flex h-full flex-col rounded-lg border bg-card p-2 text-card-foreground shadow-md hover:border-input">
      <div
        aria-hidden="true"
        className="relative aspect-5/4 w-full overflow-hidden rounded-md bg-muted"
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
            alt=""
            loading="lazy"
            className={`h-full w-full ${image.fit === "contain" ? "object-contain" : "object-cover"}`}
          />
        ) : (
          <ImageOff className="absolute top-1/2 left-1/2 size-7 -translate-1/2 text-muted-foreground" />
        )}
      </div>

      <div className="flex flex-1 flex-col px-0.5 gap-0.5 pt-2">
        <Heading className="text-sm leading-snug font-bold sm:text-base line-clamp-1">
          <Link
            to={`/products/${encodeURIComponent(product.id)}`}
            tabIndex={actionTabIndex}
            className="hover:underline after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2"
          >
            {product.name}
          </Link>
        </Heading>
        <p className="mt-0.5 text-[10px] text-muted-foreground">
          {product.vendor} · {product.locality}
        </p>

        <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground">
          {rating && (
            <span className="inline-flex items-center gap-1">
              <Star
                aria-hidden="true"
                className="size-3.5 fill-amber-500 text-amber-500"
              />
              <span aria-hidden="true">
                {rating.score.toFixed(1)} ({rating.count})
              </span>
              <span className="sr-only">
                Rated {rating.score} out of 5 by {rating.count} shoppers
              </span>
            </span>
          )}
          <span>{product.inStock ? "In stock" : "Out of stock"}</span>
        </div>

        <div className="mt-auto flex items-end justify-between gap-1 pt-1.5">
          <div className="min-w-0 tabular-nums">
            <p className="sr-only">
              {formatProductPrice(product.price)} per {product.unit}
              {previousPrice &&
                `, previously ${formatProductPrice(previousPrice)}`}
            </p>
            <div aria-hidden="true">
              <div className="flex flex-wrap items-end gap-x-1">
                <span className="font-heading text-2xl leading-none font-bold uppercase sm:text-2xl xl:text-3xl">
                  KSh
                </span>
                <span className="flex flex-col text-sm leading-none font-bold sm:text-sm xl:text-base">
                  {previousPrice && (
                    <s className="text-[10px] leading-none font-medium text-muted-foreground">
                      {formatProductAmount(previousPrice)}
                    </s>
                  )}
                  <span>{formatProductAmount(product.price)}</span>
                </span>
                <p className=" mt-0.5 text-xs leading-tight text-muted-foreground">
                  / {product.unit}
                </p>
              </div>
            </div>
          </div>
          <Button
            type="button"
            tabIndex={actionTabIndex}
            variant="marketplace"
            size="touch-icon"
            disabled={!product.inStock || !onAddToCart}
            onClick={() => onAddToCart?.(product.id)}
            aria-label={`Add ${product.name} to cart`}
            className="relative z-10"
          >
            <ShoppingCart aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
