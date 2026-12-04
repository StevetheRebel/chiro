import { CategoryProductCarousel } from "@/components/shared/CategoryProductCarousel";
import { browseCategories } from "@/features/browse/categories";
import { sampleProducts } from "@/features/shopper/products";

const featuredCategories = [
  { slug: "groceries-produce", tone: "forest" },
  { slug: "household-essentials", tone: "clay" },
  { slug: "water-drinks", tone: "sage" },
] as const;

export function FeaturedProducts() {
  return (
    <section
      aria-labelledby="featured-products-title"
      className="mt-10 sm:mt-14"
    >
      <h2
        id="featured-products-title"
        className="font-heading text-2xl font-bold sm:text-3xl"
      >
        Featured Products
      </h2>
      <p className="mt-1 mb-4 text-sm text-muted-foreground">Sample products</p>
      <div className="space-y-4 sm:space-y-6">
        {featuredCategories.map(({ slug, tone }) => {
          const category = browseCategories["/products"].find(
            (item) => item.slug === slug,
          );
          const products = sampleProducts
            .filter((product) => product.category === slug)
            .slice(0, 10);
          if (!category || !products.length) return null;
          return (
            <CategoryProductCarousel
              key={slug}
              title={category.label}
              products={products}
              tone={tone}
            />
          );
        })}
      </div>
    </section>
  );
}
