import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  bookingValidation,
  type BookingDraft,
} from "@/features/shopper/bookings";
import {
  sampleServiceQuote,
  quoteMoney,
  type ServiceQuote,
} from "@/features/shopper/service-quotes";
import type { ServiceListing } from "@/features/shopper/services";
import {
  BookingReferencePhotos,
  type BookingPhoto,
} from "./BookingReferencePhotos";
import { ServiceQuoteCard } from "./ServiceQuoteCard";

type ThreadMessage = {
  id: number;
  author: "You" | "Preview activity";
  body: string;
};

export function ServiceRequestConversation({
  service,
  draft,
  photos,
  onBack,
}: {
  service: ServiceListing;
  draft: BookingDraft;
  photos: readonly BookingPhoto[];
  onBack: () => void;
}) {
  const [messages, setMessages] = useState<ThreadMessage[]>([]);
  const [text, setText] = useState("");
  const [quote, setQuote] = useState<ServiceQuote | null>(null);
  const [status, setStatus] = useState<
    "pending" | "accepted" | "changes" | "declined"
  >("pending");
  const [error, setError] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const composer = useRef<HTMLTextAreaElement>(null);
  const history = useRef<HTMLOListElement>(null);
  const followLatest = useRef(true);
  const [unread, setUnread] = useState(0);
  useEffect(() => {
    heading.current?.focus();
  }, []);
  function append(author: ThreadMessage["author"], body: string) {
    setMessages((current) => [
      ...current,
      { id: current.length + 1, author, body },
    ]);
    if (followLatest.current) {
      requestAnimationFrame(() => {
        if (history.current)
          history.current.scrollTop = history.current.scrollHeight;
      });
    } else setUnread((count) => count + 1);
  }
  function activity(body: string) {
    append("Preview activity", body);
  }
  function message(event: FormEvent) {
    event.preventDefault();
    const body = text.trim();
    if (!body) {
      setError("Write a message before adding it to the preview.");
      return;
    }
    append("You", body);
    setText("");
    setError("");
  }
  function accept() {
    if (!quote || status !== "pending") return;
    if (Date.now() >= Date.parse(quote.expiresAt)) {
      setError("This quote has expired. Request a new quote before accepting.");
      return;
    }
    const invalid = bookingValidation(
      { ...draft, preferredDate: quote.date, timeWindow: quote.timeWindow },
      service.modes,
    );
    if (invalid) {
      setError(
        "The proposed appointment is no longer available in time. Edit the request and ask for a new quote.",
      );
      return;
    }
    setStatus("accepted");
    setError("");
    activity(
      `You accepted sample quote v${quote.version}. Payment is pending; no booking has been confirmed.`,
    );
  }
  return (
    <section className="space-y-5">
      <div>
        <h2
          ref={heading}
          tabIndex={-1}
          className="font-heading text-2xl font-bold outline-none"
        >
          Your request conversation
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          With {service.provider.businessName}. Keep the work, questions and
          final quote together.
        </p>
      </div>
      <p className="rounded-lg bg-secondary p-4 text-sm">
        Interactive preview only. Messages and sample quotes stay in this tab.
        Nothing is sent to a provider; no payment or booking is created.
      </p>
      <section className="space-y-3 rounded-xl border bg-card p-4 sm:p-5">
        <h3 className="flex items-center gap-2 font-semibold">
          <MessageCircle className="size-5" aria-hidden="true" /> Request
          details
        </h3>
        <p className="whitespace-pre-wrap text-sm wrap-anywhere">
          {draft.description}
        </p>
        {photos.length > 0 && (
          <BookingReferencePhotos photos={photos} readOnly />
        )}
        <p className="text-xs text-muted-foreground">
          Discuss the amount of work here. If you speak by phone, ask the
          provider to record the agreement in a written quote before you accept
          and pay.
        </p>
      </section>
      <ol
        ref={history}
        aria-label="Request messages"
        tabIndex={0}
        className="h-72 min-w-0 space-y-3 overflow-y-auto overscroll-contain rounded-xl border bg-background/50 p-3 focus-visible:outline-ring sm:h-96"
        aria-live="polite"
        aria-relevant="additions"
        onScroll={(event) => {
          const element = event.currentTarget;
          followLatest.current =
            element.scrollHeight - element.scrollTop - element.clientHeight <
            48;
          if (followLatest.current) setUnread(0);
        }}
      >
        {!messages.length && (
          <li className="py-8 text-center text-sm text-muted-foreground">
            Your messages and request activity will appear here.
          </li>
        )}
        {messages.map((entry) => (
          <li
            key={entry.id}
            className={`max-w-full rounded-xl p-4 text-sm sm:max-w-[90%] ${entry.author === "You" ? "ml-auto bg-secondary" : "border bg-card"}`}
          >
            <p className="mb-1 font-semibold">{entry.author}</p>
            <p className="whitespace-pre-wrap wrap-anywhere">{entry.body}</p>
          </li>
        ))}
      </ol>
      {unread > 0 && (
        <Button
          type="button"
          variant="outline"
          size="touch"
          onClick={() => {
            if (history.current)
              history.current.scrollTop = history.current.scrollHeight;
            followLatest.current = true;
            setUnread(0);
          }}
        >
          New messages ({unread})
        </Button>
      )}
      <form
        onSubmit={message}
        className="space-y-3 rounded-xl border bg-card p-4"
      >
        <label htmlFor="quote-message" className="text-sm font-semibold">
          Message about this request
        </label>
        <textarea
          ref={composer}
          id="quote-message"
          maxLength={2000}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="For example: My basket is larger than usual. Is duvet cleaning included?"
          className="min-h-24 w-full rounded-lg border border-input bg-background p-3 text-base focus-visible:outline-ring"
        />
        <Button type="submit" size="touch" disabled={!text.trim()}>
          Add message to preview
        </Button>
      </form>
      {quote && (
        <ServiceQuoteCard
          quote={quote}
          status={status}
          onAccept={accept}
          onChanges={() => {
            setStatus("changes");
            activity(
              `You requested changes to quote v${quote.version}. Describe the changes in a message; a revised quote requires fresh acceptance.`,
            );
            composer.current?.focus();
          }}
          onDecline={() => {
            setStatus("declined");
            activity(
              `You declined quote v${quote.version}. No payment is due.`,
            );
          }}
        />
      )}
      {status === "accepted" && quote && (
        <section
          aria-label="Booking payment"
          className="space-y-3 rounded-xl border bg-card p-5"
        >
          <h3 className="flex items-center gap-2 font-heading text-xl font-bold">
            <CreditCard aria-hidden="true" className="size-5" /> Payment pending
          </h3>
          <p className="text-sm">
            Accepted sample quote v{quote.version}:{" "}
            <strong>
              {quoteMoney(
                quote.items.reduce((total, item) => total + item.amount, 0),
              )}
            </strong>
            . A real booking is confirmed only after successful payment and
            provider availability validation.
          </p>
          <Button size="touch" disabled aria-describedby="quote-payment-status">
            Pay and confirm booking
          </Button>
          <p
            id="quote-payment-status"
            className="text-xs text-muted-foreground"
          >
            Payment is unavailable in this preview. No money will be collected.
          </p>
        </section>
      )}
      <div className="flex flex-wrap gap-2">
        {(!quote || status === "changes" || status === "declined") && (
          <Button
            variant="outline"
            size="touch"
            onClick={() => {
              setQuote(
                sampleServiceQuote(service, draft, (quote?.version ?? 0) + 1),
              );
              setStatus("pending");
              setError("");
              activity(
                "A sample provider quote was loaded for this preview. It is illustrative and was not sent by the provider.",
              );
            }}
          >
            {quote ? "Load revised sample quote" : "Load sample provider quote"}
          </Button>
        )}
        <Button variant="ghost" size="touch" onClick={onBack}>
          Back to request review
        </Button>
      </div>
      <p role="alert" className="text-sm text-destructive">
        {error}
      </p>
    </section>
  );
}
