import type { SampleProduct } from "./products";

export type MeasuredPurchase = {
  kind: "weight" | "volume";
  sizes: readonly number[];
};

export type PackOption = {
  id: string;
  label: string;
  price: number;
  previousPrice?: number;
  availableQuantity?: number;
  maxPerOrder?: number;
};

export type ProductPurchase =
  | MeasuredPurchase
  | { kind: "packs"; options: readonly PackOption[] };

export function getQuantityLimit(stock?: number, configuredLimit?: number) {
  return Math.min(stock ?? configuredLimit ?? 1, configuredLimit ?? stock ?? 1);
}

export function formatMeasuredAmount(
  amount: number,
  kind: MeasuredPurchase["kind"],
) {
  const smallUnit = kind === "weight" ? "g" : "mL";
  const largeUnit = kind === "weight" ? "kg" : "L";
  return amount < 1000
    ? `${amount} ${smallUnit}`
    : `${amount / 1000} ${largeUnit}`;
}

export function calculateSubtotal(
  price: number,
  amount: number,
  basis: number,
) {
  const priceInCents = Math.round(price * 100);
  return Math.round((priceInCents * amount) / basis) / 100;
}

export function getProductSizes(
  product: SampleProduct,
): readonly PackOption[] | undefined {
  const { purchase } = product;
  if (!purchase) return undefined;
  if (purchase.kind === "packs") return purchase.options;

  return purchase.sizes.map((amount) => ({
    id: String(amount),
    label: formatMeasuredAmount(amount, purchase.kind),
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
}
