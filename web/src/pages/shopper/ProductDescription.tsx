import { sampleDescriptions } from "@/features/shopper/descriptions";
import type { SampleProduct } from "@/features/shopper/products";

export function ProductDescription({ product, unit }: { product: SampleProduct; unit: string }) {
  const content = sampleDescriptions[product.id];
  const overview = content?.overview ?? [
    product.description ?? "The seller has not added a description for this product.",
  ];

  return (
    <div className="grid items-start gap-6 px-1 py-2 sm:px-2 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
      <div className="min-w-0 space-y-5">
        <div className="space-y-2.5">
          <h2 className="font-heading text-xl font-bold tracking-tight">About this product</h2>
          {overview.map((paragraph) => (
            <p key={paragraph} className="max-w-prose leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        {content && (
          <div className="space-y-2">
            <h3 className="font-heading text-base font-bold">Highlights</h3>
            <ul className="max-w-prose list-disc space-y-1.5 pl-5 text-sm leading-relaxed marker:text-primary">
              {content.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </div>
        )}
      </div>

      <div className="min-w-0 rounded-lg border bg-background p-4 sm:p-5">
        <h2 className="font-heading text-base font-bold">Product details</h2>
        <dl className="mt-2 divide-y text-sm">
          {[{ label: "Buying unit", value: unit }, ...(content?.details ?? [])].map(({ label, value }) => (
            <div key={label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-3 py-2.5 last:pb-0">
              <dt className="font-medium">{label}</dt>
              <dd className="wrap-anywhere text-muted-foreground">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
