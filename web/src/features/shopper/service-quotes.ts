import type { BookingDraft } from "./bookings";
import type { ServiceListing } from "./services";

export type ServiceQuote = {
  version: number;
  scope: string;
  items: { label: string; amount: number }[];
  date: string;
  timeWindow: string;
  expiresAt: string;
  turnaround: string;
  exclusions: string;
};

export const quoteMoney = (amount: number) =>
  new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    maximumFractionDigits: 0,
  }).format(amount);

// Illustrative provider response only. Never derive a payable quote from a listing price.
export function sampleServiceQuote(
  service: ServiceListing,
  draft: BookingDraft,
  version: number,
): ServiceQuote {
  const laundry = service.subcategory === "wash-fold";
  return {
    version,
    scope: laundry
      ? "One large laundry basket, washing, drying and folding, plus one duvet. This is an example scope for reviewing the quote design."
      : `Example agreed scope for ${service.name.toLowerCase()}. The real provider must specify the work after assessing your request.`,
    items: laundry
      ? [
          { label: "One large laundry basket", amount: 1000 },
          { label: "One duvet", amount: 400 },
          {
            label: "Pickup and return",
            amount: draft.mode === "pickup" ? 200 : 0,
          },
        ]
      : [
          { label: "Agreed service work (example)", amount: 1800 },
          {
            label: "Transport (example)",
            amount: draft.mode === "drop-off" ? 0 : 200,
          },
        ],
    date: draft.preferredDate,
    timeWindow: draft.timeWindow,
    expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
    turnaround: laundry
      ? "Return within 48 hours of collection or drop-off."
      : "Complete within the agreed service window.",
    exclusions:
      "Only the work listed above is included. Extra items, materials or work require a revised quote and your acceptance before payment.",
  };
}
