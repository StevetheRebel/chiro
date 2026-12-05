import {
  ArrowLeft,
  ChevronRight,
  ShoppingBag,
  Star,
  Store,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { browseCategories, cataloguePath } from "@/features/browse/categories";
import {
  findProduct,
  formatProductAmount,
  formatProductPrice,
  type SampleProduct,
} from "@/features/shopper/products";
import {
  calculateSubtotal,
  formatMeasuredAmount,
  getQuantityLimit,
} from "@/features/shopper/purchase";
import { recordProductView } from "@/features/shopper/recentProducts";
import { ProductDescription } from "./ProductDescription";
import { ProductMediaGallery } from "./ProductMediaGallery";
import { ProductQuantity } from "./ProductQuantity";
import { ProductRecommendations } from "./ProductRecommendations";
import { ProductReviews } from "./ProductReviews";
import { StoreProfile } from "./StoreProfile";

const productTabClass =
  "min-w-0 px-1 aria-selected:bg-secondary! aria-selected:font-semibold aria-selected:text-secondary-foreground!";

function RatingSummary({
  rating,
}: {
  rating: NonNullable<SampleProduct["rating"]>;
}) {
  return (
    <span className="inline-flex flex-wrap items-center gap-1.5 text-sm">
      <Star
        aria-hidden="true"
        className="size-4 fill-amber-500 text-amber-500"
      />
      <span className="font-semibold">
        {rating.score.toFixed(1)}
        <span className="sr-only"> out of 5</span>
      </span>
      <span className="text-muted-foreground">
        ({rating.count} {rating.count === 1 ? "rating" : "ratings"})
      </span>
    </span>
  );
}

function ProductDetails({ product, catalogueSearch }: {
  product: SampleProduct;
  catalogueSearch?: string;
}) {
  const [sizeId, setSizeId] = useState<string>();
  const [activeTab, setActiveTab] = useState("description");
  const reviewsTab = useRef<HTMLButtonElement>(null);
  const { name, vendor, locality, rating, purchase } = product;
  const measure =
    purchase?.kind === "weight" || purchase?.kind === "volume"
      ? purchase
      : undefined;
  const sizes =
    purchase?.kind === "packs"
      ? purchase.options
      : measure?.sizes.map((amount) => ({
          id: String(amount),
          label: formatMeasuredAmount(amount, measure.kind),
          price: calculateSubtotal(product.price, amount, 1000),
          previousPrice:
            product.previousPrice === undefined
              ? undefined
              : calculateSubtotal(product.previousPrice, amount, 1000),
          availableQuantity:
            product.availableQuantity === undefined
              ? undefined
              : Math.floor(product.availableQuantity / amount),
          maxPerOrder:
            product.maxPerOrder === undefined
              ? undefined
              : Math.floor(product.maxPerOrder / amount),
        }));
  const size = sizes?.find(({ id }) => id === sizeId) ?? sizes?.[0];
  const price = size?.price ?? product.price;
  const previousPrice = size ? size.previousPrice : product.previousPrice;
  const unit = size?.label ?? product.unit;
  const discounted = previousPrice !== undefined && previousPrice > price;
  const quantityLimit = getQuantityLimit(
    size ? size.availableQuantity : product.availableQuantity,
    size ? size.maxPerOrder : product.maxPerOrder,
  );
  const isAvailable = product.inStock && quantityLimit > 0;

  return (
    <>
      <div className="grid items-start gap-5 lg:grid-cols-2 lg:gap-8">
        <ProductMediaGallery product={product} />

        <section
          aria-labelledby="product-title"
          className="min-w-0 rounded-xl border bg-card p-4 sm:p-6"
        >
          <h1
            id="product-title"
            className="font-heading text-3xl font-bold tracking-tight wrap-anywhere sm:text-4xl"
          >
            {name}
          </h1>
          <p className="mt-2 inline-flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
            <Store aria-hidden="true" className="size-4" />
            <span className="font-medium text-foreground">{vendor}</span>
            <span aria-hidden="true">·</span>
            {locality}
          </p>
          {rating && (
            <div className="mt-2">
              <Button
                type="button"
                variant="ghost"
                size="touch"
                className="-ml-2 px-2"
                onClick={() => {
                  setActiveTab("reviews");
                  reviewsTab.current?.focus();
                }}
              >
                <RatingSummary rating={rating} />
              </Button>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
            <p className="sr-only" aria-live="polite">
              {formatProductPrice(price)} per {unit}
              {discounted &&
                `, previously ${formatProductPrice(previousPrice)}`}
            </p>
            <div
              aria-hidden="true"
              className="flex flex-wrap items-end gap-1.5 tabular-nums"
            >
              <span className="font-heading text-3xl leading-none font-bold uppercase sm:text-4xl md:text-4xl">
                KSh
              </span>
              <span className="flex flex-col font-heading text-2xl leading-none font-bold sm:text-2xl ">
                {discounted && (
                  <s className="mb-0.5 text-[10px] font-medium text-muted-foreground">
                    {formatProductAmount(previousPrice)}
                  </s>
                )}
                {formatProductAmount(price)}
              </span>
              <span className="text-sm text-muted-foreground">/ {unit}</span>
            </div>
            <span
              className={
                isAvailable
                  ? "rounded-md bg-secondary px-2.5 py-1 text-sm font-semibold text-secondary-foreground"
                  : "rounded-md bg-destructive/10 px-2.5 py-1 text-sm font-semibold text-destructive"
              }
            >
              {isAvailable ? "In stock" : "Out of stock"}
            </span>
          </div>

          {sizes && sizes.length > 1 && (
            <fieldset className="mt-5 min-w-0 border-t pt-4 sm:flex sm:items-start sm:gap-5">
              <legend className="sr-only">Size</legend>
              <span
                aria-hidden="true"
                className="inline-block pt-2 text-sm font-semibold sm:w-16 sm:shrink-0"
              >
                Size
              </span>
              <div className="mt-2 flex flex-wrap gap-2 sm:mt-0">
                {sizes.map((option) => (
                  <Button
                    key={option.id}
                    type="button"
                    variant="outline"
                    size="touch"
                    className="h-auto min-h-11 whitespace-normal aria-pressed:border-primary aria-pressed:bg-secondary aria-pressed:text-secondary-foreground"
                    aria-pressed={option.id === size?.id}
                    onClick={() => setSizeId(option.id)}
                  >
                    {option.label}
                    {getQuantityLimit(
                      option.availableQuantity,
                      option.maxPerOrder,
                    ) === 0 && <span className="sr-only"> (out of stock)</span>}
                  </Button>
                ))}
              </div>
            </fieldset>
          )}

          {isAvailable && (
            <ProductQuantity
              key={size?.id ?? product.id}
              price={price}
              maximum={quantityLimit}
            />
          )}

          <Button
            type="button"
            variant="marketplace"
            size="touch"
            disabled
            className={
              isAvailable
                ? "mt-4 h-12 w-full gap-2 bg-forest disabled:border-border disabled:bg-secondary disabled:text-secondary-foreground disabled:opacity-100"
                : "mt-4 h-12 w-full disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100"
            }
            aria-describedby={isAvailable ? "product-cart-preview" : undefined}
          >
            <ShoppingBag aria-hidden="true" className="size-5" />
            {isAvailable ? "Add to cart" : "Unavailable"}
          </Button>
          {isAvailable && (
            <p
              id="product-cart-preview"
              className="mt-2 text-center text-sm text-muted-foreground"
            >
              Cart is unavailable in this preview.
            </p>
          )}
        </section>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="mt-7 rounded-xl border bg-card p-3 sm:mt-9 sm:p-5"
      >
        <TabsList
          aria-label="Product information"
          className="grid w-full grid-cols-3 bg-background group-data-horizontal/tabs:h-12"
        >
          <TabsTrigger value="description" className={productTabClass}>
            Description
          </TabsTrigger>
          <TabsTrigger
            value="reviews"
            ref={reviewsTab}
            className={productTabClass}
          >
            Reviews
          </TabsTrigger>
          <TabsTrigger value="store" className={productTabClass}>
            Store profile
          </TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="pt-4 pb-2">
          <ProductDescription product={product} unit={unit} />
        </TabsContent>
        <TabsContent value="reviews" className="px-1 pt-4 pb-2">
          <ProductReviews product={product} />
        </TabsContent>
        <TabsContent value="store" className="pt-4 pb-2">
          <StoreProfile product={product} catalogueSearch={catalogueSearch} />
        </TabsContent>
      </Tabs>
      <ProductRecommendations product={product} catalogueSearch={catalogueSearch} />
    </>
  );
}

export default function ProductDetailsPage() {
  const { productId } = useParams();
  const { state } = useLocation();
  const product = findProduct(productId);
  const viewedId = product?.id;
  const catalogueSearch =
    typeof state?.catalogueSearch === "string"
      ? state.catalogueSearch
      : undefined;
  const catalogue = {
    pathname: "/products",
    search: catalogueSearch ? `?${catalogueSearch}` : "",
  };
  const category = browseCategories["/products"].find(
    ({ slug }) => slug === product?.category,
  );
  const subcategory = category?.subcategories.find(
    ({ slug }) => slug === product?.subcategory,
  );

  useEffect(() => {
    if (viewedId) recordProductView(viewedId);
  }, [viewedId]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [productId]);

  return (
    <>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <Button asChild variant="ghost" size="touch" className="-ml-2 px-2">
          <Link to={catalogue}>
            <ArrowLeft aria-hidden="true" className="size-4" />
            {catalogueSearch === undefined
              ? "Browse products"
              : "Back to results"}
          </Link>
        </Button>
        {category && (
          <nav
            aria-label="Product category"
            className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground"
          >
            <Link to="/products" className="hover:underline">
              Shop
            </Link>
            <ChevronRight aria-hidden="true" className="size-3.5" />
            <Link
              to={cataloguePath("/products", category.slug)}
              className="hover:underline"
            >
              {category.label}
            </Link>
            {subcategory && (
              <>
                <ChevronRight aria-hidden="true" className="size-3.5" />
                <Link
                  to={cataloguePath(
                    "/products",
                    category.slug,
                    subcategory.slug,
                  )}
                  className="hover:underline"
                >
                  {subcategory.label}
                </Link>
              </>
            )}
          </nav>
        )}
      </div>

      {product ? (
        <ProductDetails key={product.id} product={product} catalogueSearch={catalogueSearch} />
      ) : (
        <section className="rounded-xl border bg-card p-5 sm:p-8">
          <h1 className="font-heading text-3xl font-bold">Product not found</h1>
          <p className="mt-2 text-muted-foreground">
            This listing may have moved or is no longer available.
          </p>
        </section>
      )}
    </>
  );
}
