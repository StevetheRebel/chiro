import { Heart } from "lucide-react";
import { Link, useSearchParams } from "react-router";
import { Button } from "@/components/ui/button";
import { Pagination, PaginationContent, PaginationItem } from "@/components/ui/pagination";
import { ProductCartButton } from "@/components/shared/ProductCartButton";
import { ProductPhoto } from "@/components/shared/ProductPhoto";
import { useSession } from "@/features/auth/session";
import { findProduct, formatProductPrice } from "@/features/shopper/products";
import { getProductSizes } from "@/features/shopper/purchase";
import { removeWishlistItem, useWishlist } from "@/features/shopper/wishlist";

export default function WishlistPage({ standalone = false }: { standalone?: boolean }) {
  const ids = useWishlist();
  const session = useSession();
  const [params, setParams] = useSearchParams();
  const pageCount = Math.max(1, Math.ceil(ids.length / 8));
  const requested = Number(params.get("page"));
  const page = Number.isFinite(requested) ? Math.min(pageCount, Math.max(1, Math.floor(requested))) : 1;
  function goToPage(value: number) {
    const next = new URLSearchParams(params);
    next.set("page", String(value));
    setParams(next);
  }
  return <div className="space-y-5">
    {standalone && <h1 className="font-heading text-3xl font-bold">Wishlist</h1>}
    <p className="text-sm text-muted-foreground">{session ? "Your saved products are kept in this browser for your account." : "Your guest wishlist is saved in this browser. Signed-in accounts have their own separate wishlists."}</p>
    <p role="status" className="text-sm font-semibold">{ids.length} saved {ids.length === 1 ? "product" : "products"}</p>
    {ids.length ? <ul aria-label="Saved products" className="space-y-3">{ids.slice((page - 1) * 8, page * 8).map((id) => {
      const product = findProduct(id);
      const size = product ? getProductSizes(product)?.[0] : undefined;
      const price = size?.price ?? product?.price;
      const previousPrice = size ? size.previousPrice : product?.previousPrice;
      return <li key={id} className="grid grid-cols-[4rem_minmax(0,1fr)] gap-3 rounded-xl border bg-card p-3 sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-4 sm:p-4">
        <ProductPhoto image={product?.image} className="size-16 rounded-lg sm:size-24" />
        <div className="min-w-0">
          {product ? <h3 className="line-clamp-2 font-semibold"><Link to={"/products/" + encodeURIComponent(id)} className="hover:underline">{product.name}</Link></h3> : <h3 className="font-semibold">Product no longer available</h3>}
          {product && <p className="mt-1 text-xs text-muted-foreground">{product.vendor}</p>}
          {price !== undefined && <p className="mt-2 font-heading text-lg font-bold">{formatProductPrice(price)} <span className="text-xs font-normal text-muted-foreground">/ {size?.label ?? product?.unit}</span></p>}
          {previousPrice !== undefined && price !== undefined && previousPrice > price && <s className="text-xs text-muted-foreground">{formatProductPrice(previousPrice)}</s>}
          {product && !product.inStock && <p className="mt-1 text-xs font-semibold text-destructive">Out of stock</p>}
        </div>
        <div className="col-span-2 flex flex-wrap items-center justify-end gap-2 border-t pt-3">
          <Button type="button" variant="ghost" size="touch" onClick={() => removeWishlistItem(id)} aria-label={"Remove " + (product?.name ?? "unavailable product") + " from wishlist"}>Remove</Button>
          {product && <ProductCartButton product={product} showLabel />}
        </div>
      </li>;
    })}</ul> : <div className="py-10 text-center"><Heart aria-hidden="true" className="mx-auto mb-4 size-12 text-primary" /><h3 className="font-heading text-xl font-bold">Save something for later</h3><p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">Tap the heart on a product to keep it here. You can come back to it whenever you are ready.</p><Button asChild size="touch" className="mt-6"><Link to="/products">Start shopping</Link></Button></div>}
    {pageCount > 1 && <Pagination aria-label="Wishlist pages"><PaginationContent><PaginationItem><Button variant="outline" disabled={page === 1} onClick={() => goToPage(page - 1)}>Previous</Button></PaginationItem><PaginationItem><span className="px-3 text-sm">{page} / {pageCount}</span></PaginationItem><PaginationItem><Button variant="outline" disabled={page === pageCount} onClick={() => goToPage(page + 1)}>Next</Button></PaginationItem></PaginationContent></Pagination>}
  </div>;
}
