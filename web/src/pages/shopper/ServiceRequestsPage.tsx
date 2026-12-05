import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router";
import { CalendarDays, FilePenLine, MessageCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSession } from "@/features/auth/session";
import {
  deleteBookingDraft,
  listBookingDrafts,
  subscribeBookingDrafts,
} from "@/features/shopper/bookings";
import { findService } from "@/features/shopper/services";
import { CataloguePagination } from "./CataloguePagination";

export default function ServiceRequestsPage({
  embedded = false,
}: {
  embedded?: boolean;
}) {
  const session = useSession();
  return (
    <ServiceRequests
      key={session?.user.id ?? "guest"}
      embedded={embedded}
      signedIn={!!session}
    />
  );
}

function ServiceRequests({
  embedded,
  signedIn,
}: {
  embedded: boolean;
  signedIn: boolean;
}) {
  const { state } = useLocation();
  const [saved, setSaved] = useState(listBookingDrafts);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [feedback, setFeedback] = useState(
    state?.draftSaved
      ? "Draft saved in this browser. No request has been sent."
      : "",
  );
  const [error, setError] = useState("");
  const [params, setParams] = useSearchParams();
  const tab = ["drafts", "active", "bookings"].includes(params.get("tab") ?? "")
    ? params.get("tab")!
    : "drafts";
  const totalPages = Math.max(1, Math.ceil(saved.drafts.length / 6));
  const requestedPage = Number(params.get("page"));
  const page = Number.isSafeInteger(requestedPage)
    ? Math.max(1, Math.min(totalPages, requestedPage))
    : 1;
  useEffect(
    () => subscribeBookingDrafts(() => setSaved(listBookingDrafts())),
    [],
  );
  const Heading = embedded ? "h3" : "h1";
  return (
    <div className="min-w-0 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Heading className="font-heading text-2xl font-bold">
            {embedded ? "Your services, in one place" : "Service requests"}
          </Heading>
          <p className="mt-2 text-sm text-muted-foreground">
            Continue a draft, follow a request or revisit a confirmed booking.
          </p>
        </div>
        <Button asChild variant="outline" size="touch">
          <Link to="/services">Find services</Link>
        </Button>
      </div>
      {!embedded && signedIn && (
        <Link
          to="/account/service-requests"
          className="text-sm font-semibold text-primary underline"
        >
          Open in my account
        </Link>
      )}
      <p className="rounded-lg bg-secondary p-4 text-sm">
        {signedIn
          ? "These drafts belong to your signed-in account in this browser."
          : "These are your guest drafts in this browser. They do not move into an account when you sign in."}{" "}
        Drafts have not been sent and cannot receive replies. Photos must be
        reattached when you reopen a draft.
      </p>
      <Tabs
        value={tab}
        onValueChange={(value) => {
          const next = new URLSearchParams(params);
          next.set("tab", value);
          next.delete("page");
          setParams(next);
          setDeleting(null);
        }}
      >
        <TabsList
          aria-label="Service request views"
          className="grid h-auto! w-full grid-cols-3"
        >
          <TabsTrigger value="drafts" className="min-h-11">
            Drafts ({saved.drafts.length})
          </TabsTrigger>
          <TabsTrigger value="active" className="min-h-11">
            Active requests
          </TabsTrigger>
          <TabsTrigger value="bookings" className="min-h-11">
            Bookings
          </TabsTrigger>
        </TabsList>
        <TabsContent value="drafts" className="mt-4 space-y-4">
          {saved.error ? (
            <div role="alert" className="space-y-3 rounded-lg border p-4">
              <p>{saved.error}</p>
              <Button
                variant="outline"
                onClick={() => setSaved(listBookingDrafts())}
              >
                Try again
              </Button>
            </div>
          ) : saved.drafts.length ? (
            <>
              <ul aria-label="Saved service drafts" className="space-y-4">
                {saved.drafts
                  .slice((page - 1) * 6, page * 6)
                  .map(({ draft, savedAt }) => {
                    const service = findService(draft.serviceId);
                    return (
                      <li
                        key={draft.serviceId}
                        className="min-w-0 space-y-3 rounded-xl border bg-card p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <h3 className="font-heading text-lg font-bold wrap-anywhere">
                            {service?.name ?? "Unavailable service"}
                          </h3>
                          <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold">
                            Unsent draft
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {service
                            ? `${service.provider.businessName} · ${service.provider.locality}`
                            : "This service is no longer in the catalogue. Delete this draft or find another provider."}
                        </p>
                        <p className="line-clamp-2 whitespace-pre-wrap text-sm wrap-anywhere">
                          {draft.description.trim() ||
                            "No work description added yet."}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {savedAt
                            ? `Saved ${new Intl.DateTimeFormat("en-KE", { timeZone: "Africa/Nairobi", dateStyle: "medium", timeStyle: "short" }).format(new Date(savedAt))} EAT`
                            : "Previously saved in this browser"}
                        </p>
                        {deleting === draft.serviceId ? (
                          <div className="space-y-3 rounded-lg bg-secondary p-3">
                            <p className="text-sm">
                              Delete this draft? This cannot be undone.
                            </p>
                            <div className="flex flex-wrap gap-2">
                              <Button
                                size="touch"
                                variant="destructive"
                                onClick={() => {
                                  if (deleteBookingDraft(draft.serviceId)) {
                                    setDeleting(null);
                                    setFeedback("Draft deleted.");
                                    setError("");
                                  } else
                                    setError(
                                      "This draft could not be deleted. Try again.",
                                    );
                                }}
                              >
                                Delete draft
                              </Button>
                              <Button
                                variant="outline"
                                size="touch"
                                onClick={() => setDeleting(null)}
                              >
                                Keep draft
                              </Button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-2">
                            {service && (
                              <Button asChild size="touch">
                                <Link
                                  to={`/services/${encodeURIComponent(service.id)}/book`}
                                >
                                  Continue editing
                                </Link>
                              </Button>
                            )}
                            <Button
                              size="touch"
                              variant="ghost"
                              aria-label={`Delete draft for ${service?.name ?? draft.serviceId}`}
                              onClick={() => {
                                setDeleting(draft.serviceId);
                                setFeedback("");
                              }}
                            >
                              <Trash2 aria-hidden="true" className="size-4" />{" "}
                              Delete
                            </Button>
                          </div>
                        )}
                      </li>
                    );
                  })}
              </ul>
              {totalPages > 1 && (
                <CataloguePagination
                  label="Draft pages"
                  currentPage={page}
                  totalPages={totalPages}
                  params={params}
                  onPageChange={() =>
                    window.scrollTo({ top: 0, behavior: "instant" })
                  }
                />
              )}
            </>
          ) : (
            <RequestEmpty
              icon={FilePenLine}
              title="No saved drafts"
              description="Choose a service, start a quote request and select Save and finish later. It will appear here so you can continue."
            />
          )}
          <p className="text-xs text-muted-foreground">
            One draft per service, per account or guest scope. Saving again
            updates that draft. Browser storage does not sync across devices.
          </p>
        </TabsContent>
        <TabsContent value="active" className="mt-4">
          <RequestEmpty
            icon={MessageCircle}
            title="Provider responses will appear here"
            description="After you send a quote request, this area will hold its conversation, unread replies, quotes to review and payment-pending updates. Live requests and responses are not connected yet; conversation previews are not submitted requests."
          />
        </TabsContent>
        <TabsContent value="bookings" className="mt-4">
          <RequestEmpty
            icon={CalendarDays}
            title="Confirmed services will appear here"
            description="An accepted quote becomes a booking after successful payment and provider availability checks. No booking has been created by the preview. Completed and cancelled bookings will also be accessible here once connected."
          />
        </TabsContent>
      </Tabs>
      <p role="status" className="text-sm text-primary">
        {feedback}
      </p>
      <p role="alert" className="text-sm text-destructive">
        {error}
      </p>
    </div>
  );
}

function RequestEmpty({
  icon: Icon,
  title,
  description,
}: {
  icon: typeof FilePenLine;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center rounded-xl border bg-card px-4 py-10 text-center">
      <Icon aria-hidden="true" className="mb-4 size-10 text-primary" />
      <h3 className="font-heading text-xl font-bold">{title}</h3>
      <p className="mt-3 max-w-lg text-sm text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
