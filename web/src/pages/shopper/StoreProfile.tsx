import { BadgeCheck, MapPin, Store } from "lucide-react";
import { ProductCard } from "@/components/shared/ProductCard";
import { sampleProducts, type SampleProduct } from "@/features/shopper/products";
import { sampleStoreProfiles } from "@/features/shopper/stores";

const relatedProductLimit = 4;

export function StoreProfile({ product, catalogueSearch }: {
  product: SampleProduct;
  catalogueSearch?: string;
}) {
  const { vendor, locality } = product;
  const profile = sampleStoreProfiles.find((store) => store.vendor === vendor && store.locality === locality);
  const relatedProducts = sampleProducts
    .filter((item) => item.id !== product.id && item.inStock && item.vendor === vendor && item.locality === locality)
    .slice(0, relatedProductLimit);
  const owner = profile?.owner;
  const visit = profile?.visit;
  const visitDetails = [
    { label: "Shop location", value: visit?.publicAddress },
    { label: "Opening hours", value: visit?.hours },
    { label: "Pickup", value: visit?.pickup },
  ].filter(({ value }) => value);

  return (
    <div className="space-y-6 px-1 py-2 sm:px-2">
      <header className="flex items-center gap-4 rounded-lg border bg-background p-3 sm:gap-5 sm:p-5">
        {profile?.photo ? (
          <img
            src={profile.photo}
            alt=""
            loading="lazy"
            className="size-18 shrink-0 rounded-lg object-cover object-right sm:size-24"
          />
        ) : (
          <span aria-hidden="true" className="grid size-18 shrink-0 place-items-center rounded-lg bg-secondary text-secondary-foreground sm:size-24">
            <Store className="size-7 sm:size-9" />
          </span>
        )}
        <div className="min-w-0 space-y-2">
          <h2 className="font-heading text-2xl font-bold tracking-tight wrap-anywhere sm:text-3xl">{vendor}</h2>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
            <p className="inline-flex items-center gap-1.5 text-muted-foreground">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              {locality}
            </p>
            {profile?.approved && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-2 py-1 text-xs font-semibold text-secondary-foreground">
                <BadgeCheck aria-hidden="true" className="size-4" />
                Approved seller
              </span>
            )}
          </div>
        </div>
      </header>

      {owner && (
        <section aria-labelledby="store-owner-heading" className={owner.portrait ? "grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-3 rounded-lg border bg-background p-4 sm:gap-x-6 sm:p-5" : "space-y-3 rounded-lg border bg-background p-4 sm:p-5"}>
          {owner.portrait && (
            <div className="size-24 overflow-hidden rounded-lg bg-secondary min-[375px]:size-28 sm:row-span-2 sm:size-40">
              <img
                src={owner.portrait.url}
                alt={owner.name + " at " + vendor}
                loading="lazy"
                className="size-full origin-[center_17%] object-cover"
                style={{ objectPosition: owner.portrait.position, scale: owner.portrait.zoom }}
              />
            </div>
          )}
          <div className="min-w-0 sm:self-end">
            <h3 id="store-owner-heading" className="text-sm font-semibold text-muted-foreground">Meet the owner</h3>
            <p className="mt-1 font-heading text-xl font-bold tracking-tight wrap-anywhere sm:text-2xl">{owner.name}</p>
            <p className="mt-0.5 text-sm text-muted-foreground">{owner.role}</p>
          </div>
          <p className="col-span-full max-w-prose text-sm leading-relaxed sm:col-span-1 sm:col-start-2 sm:self-start">
            {owner.introduction}
          </p>
        </section>
      )}

      {profile && (
        <div className={visitDetails.length ? "grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8" : undefined}>
          <section className="space-y-2">
            <h3 className="font-heading text-lg font-bold">About the store</h3>
            <p className="max-w-prose leading-relaxed text-muted-foreground">{profile.description}</p>
          </section>
          {visitDetails.length > 0 && (
            <section className="rounded-lg border bg-background p-4 sm:p-5">
              <h3 className="font-heading text-base font-bold">Visit or collect</h3>
              <dl className="mt-2 divide-y text-sm">
                {visitDetails.map(({ label, value }) => (
                  <div key={label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 py-2.5 last:pb-0">
                    <dt className="font-medium">{label}</dt>
                    <dd className="wrap-anywhere text-muted-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      )}

      {relatedProducts.length > 0 && (
        <section className="space-y-3 border-t pt-5">
          <h3 className="font-heading text-lg font-bold">More from this store</h3>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
            {relatedProducts.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} headingLevel={4} catalogueSearch={catalogueSearch} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
