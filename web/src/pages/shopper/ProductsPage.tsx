import { useSearchParams } from "react-router";
import { ProductCard } from "@/components/shared/ProductCard";
import { sampleProducts } from "@/features/shopper/products";

export function ProductsPage() {
  const [params] = useSearchParams();
  const category = params.get("category");
  const subcategory = params.get("subcategory");
  const query = params.get("q")?.trim().toLowerCase();
  const products = sampleProducts.filter(
    (product) =>
      (!category || product.category === category) &&
      (!subcategory || product.subcategory === subcategory) &&
      (!query ||
        `${product.name} ${product.vendor} ${product.locality}`
          .toLowerCase()
          .includes(query)),
  );

  return (
    <>
      <h1 className="font-heading text-3xl font-bold">Shop products</h1>
      {products.length ? (
        <section aria-labelledby="sample-listings-title" className="mt-5">
          <h2
            id="sample-listings-title"
            className="mb-3 text-sm font-semibold text-muted-foreground"
          >
            Sample products
          </h2>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {products.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="mt-4 text-muted-foreground">
          No sample products match this search.
        </p>
      )}
    </>
  );
}
