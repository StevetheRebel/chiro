import { Button } from "@/components/ui/button";
import {
  bookingTimeWindows,
  formatBookingDate,
} from "@/features/shopper/bookings";
import {
  quoteMoney,
  type ServiceQuote,
} from "@/features/shopper/service-quotes";

export function ServiceQuoteCard({
  quote,
  status,
  onAccept,
  onChanges,
  onDecline,
}: {
  quote: ServiceQuote;
  status: "pending" | "accepted" | "changes" | "declined";
  onAccept: () => void;
  onChanges: () => void;
  onDecline: () => void;
}) {
  // Read at the action boundary as well; a quote may expire while the page is open.
  return (
    <section
      aria-label="Provider quote"
      className="min-w-0 space-y-4 rounded-xl border border-primary/30 bg-card p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-heading text-xl font-bold">
          Provider quote · v{quote.version}
        </h3>
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
          Sample quote
        </span>
      </div>
      <p className="whitespace-pre-wrap text-sm wrap-anywhere">{quote.scope}</p>
      <dl className="divide-y text-sm">
        {quote.items.map((item) => (
          <div key={item.label} className="flex justify-between gap-4 py-3">
            <dt>{item.label}</dt>
            <dd className="shrink-0 font-semibold">
              {quoteMoney(item.amount)}
            </dd>
          </div>
        ))}
        <div className="flex justify-between gap-4 py-3 text-lg font-bold">
          <dt>Total payable</dt>
          <dd>
            {quoteMoney(
              quote.items.reduce((total, item) => total + item.amount, 0),
            )}
          </dd>
        </div>
      </dl>
      <dl className="grid gap-3 text-sm sm:grid-cols-2">
        <div>
          <dt className="text-muted-foreground">Proposed appointment (EAT)</dt>
          <dd className="mt-1 font-semibold">
            {formatBookingDate(quote.date)}
            <br />
            {
              bookingTimeWindows.find(
                (window) => window.value === quote.timeWindow,
              )?.label
            }
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">Quote valid until (EAT)</dt>
          <dd className="mt-1 font-semibold">
            {new Intl.DateTimeFormat("en-KE", {
              timeZone: "Africa/Nairobi",
              dateStyle: "medium",
              timeStyle: "short",
            }).format(new Date(quote.expiresAt))}
          </dd>
        </div>
      </dl>
      <p className="text-sm">
        <span className="font-semibold">Turnaround: </span>
        {quote.turnaround}
      </p>
      <p className="text-sm text-muted-foreground">{quote.exclusions}</p>
      {status === "pending" ? (
        <div className="flex flex-wrap gap-2">
          <Button size="touch" onClick={onAccept}>
            Accept quote
          </Button>
          <Button size="touch" variant="outline" onClick={onChanges}>
            Request changes
          </Button>
          <Button size="touch" variant="ghost" onClick={onDecline}>
            Decline quote
          </Button>
        </div>
      ) : (
        <p
          role="status"
          className="rounded-lg bg-secondary p-3 text-sm font-semibold"
        >
          {status === "accepted"
            ? `Quote v${quote.version} accepted in preview · payment pending`
            : status === "changes"
              ? "Changes requested · awaiting a revised quote"
              : "Quote declined · no payment due"}
        </p>
      )}
      <p className="text-xs text-muted-foreground">
        Accepting applies to this version, scope, total and appointment only.
        This sample is not a payable offer or a confirmed booking.
      </p>
    </section>
  );
}
