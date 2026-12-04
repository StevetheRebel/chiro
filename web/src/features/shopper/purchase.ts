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

export type ProductPurchase = MeasuredPurchase | { kind: "packs"; options: readonly PackOption[] };

export function getQuantityLimit(stock?: number, configuredLimit?: number) {
  return Math.min(stock ?? configuredLimit ?? 1, configuredLimit ?? stock ?? 1);
}

export function formatMeasuredAmount(amount: number, kind: MeasuredPurchase["kind"]) {
  const smallUnit = kind === "weight" ? "g" : "mL";
  const largeUnit = kind === "weight" ? "kg" : "L";
  return amount < 1000 ? `${amount} ${smallUnit}` : `${amount / 1000} ${largeUnit}`;
}

export function calculateSubtotal(price: number, amount: number, basis: number) {
  const priceInCents = Math.round(price * 100);
  return Math.round((priceInCents * amount) / basis) / 100;
}
