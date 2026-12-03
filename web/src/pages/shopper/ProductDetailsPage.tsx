import { useEffect } from "react";
import { Link, useParams } from "react-router";
import { findProduct, formatProductPrice } from "@/features/shopper/products";
import { recordProductView } from "@/features/shopper/recentProducts";

export function ProductDetailsPage() {
  const { productId } = useParams();
  const product = findProduct(productId);
  const viewedId = product?.id;

  useEffect(() => {
    if (viewedId) recordProductView(viewedId);
  }, [viewedId]);

  return (
    <>
      <h1 className="font-heading text-3xl font-bold">
        {product?.name ?? "Product not found"}
      </h1>
      {product && (
        <>
          <p className="mt-2 text-muted-foreground">
            {product.vendor} · {product.locality}
          </p>
          <p className="mt-3 font-semibold tabular-nums">
            {formatProductPrice(product.price)} / {product.unit}
          </p>
        </>
      )}
      <Link
        to="/products"
        className="mt-4 inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
      >
        Browse products
      </Link>
    </>
  );
}
