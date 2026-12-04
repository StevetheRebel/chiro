import { Check, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router";
import { Button } from "@/components/ui/button";
import {
  findProduct,
  formatProductAmount,
  formatProductPrice,
} from "@/features/shopper/products";
import { addCartItem, getCartQuantityLimit, useCart } from "@/features/shopper/cart";
import { getProductSizes } from "@/features/shopper/purchase";
import type { ProductSummary } from "@/features/shopper/products";
import { ProductPhoto } from "./ProductPhoto";

type ProductCardProps = {
  product: ProductSummary;
  onAddToCart?: (productId: string) => void;
  headingLevel?: 2 | 3 | 4;
  actionTabIndex?: number;
  catalogueSearch?: string;
};

export function ProductCard({
  product,
  onAddToCart,
  headingLevel = 3,
  actionTabIndex,
  catalogueSearch,
}: ProductCardProps) {
  const { image, rating } = product;
  const Heading = `h${headingLevel}` as const;
  const cart = useCart();
  const listing = findProduct(product.id);
  const size = listing ? getProductSizes(listing)?.[0] : undefined;
  const sizeId = size?.id ?? null;
  const quantity = cart.find((item) => item.productId === product.id && item.sizeId === sizeId)?.quantity ?? 0;
  const maximum = listing ? getCartQuantityLimit(cart, listing, size) : 0;
  const unavailable = !product.inStock || (!onAddToCart && quantity >= maximum);
  const price = size?.price ?? product.price;
  const unit = size?.label ?? product.unit;
  const oldPrice = size ? size.previousPrice : product.previousPrice;
  const previousPrice = oldPrice && oldPrice > price ? oldPrice : undefined;

  function addProduct() {
    if (onAddToCart) {
      onAddToCart(product.id);
      return;
    }
    addCartItem({ productId: product.id, sizeId, quantity: 1 });
  }

  return (
    <article className="lift-on-hover group relative flex h-full flex-col rounded-lg border bg-card p-2 text-card-foreground shadow-md hover:border-input">
      <ProductPhoto image={image} className="aspect-5/4 w-full rounded-md" />

      <div className="flex flex-1 flex-col px-0.5 gap-0.5 pt-2">
        <Heading className="text-sm leading-snug font-bold sm:text-base line-clamp-1">
          <Link
            to={`/products/${encodeURIComponent(product.id)}`}
            state={catalogueSearch === undefined ? undefined : { catalogueSearch }}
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
              {formatProductPrice(price)} per {unit}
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
                  <span>{formatProductAmount(price)}</span>
                </span>
                <p className=" mt-0.5 text-xs leading-tight text-muted-foreground">
                  / {unit}
                </p>
              </div>
            </div>
          </div>
          <Button
            type="button"
            tabIndex={actionTabIndex}
            variant="marketplace"
            size="touch-icon"
            disabled={unavailable}
            onClick={addProduct}
            aria-label={`Add ${product.name}${size ? ", " + size.label : ""} to cart`}
            title={quantity > 0 ? `${quantity} in cart` : undefined}
            className="relative z-10"
          >
            {quantity > 0 ? <Check aria-hidden="true" className="size-4" /> : <ShoppingCart aria-hidden="true" className="size-4" />}
          </Button>
        </div>
      </div>
    </article>
  );
}
