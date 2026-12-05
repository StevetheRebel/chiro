import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  MapPin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ServicePrice } from "@/components/shared/ServicePresentation";
import { WishlistButton } from "@/components/shared/WishlistButton";
import { useSession } from "@/features/auth/session";
import { readDeliveryAddresses } from "@/features/shopper/addresses";
import {
  bookingTimeWindows,
  bookingValidation,
  formatBookingDate,
  kenyaNow,
  readBookingDraft,
  saveBookingDraft,
  type BookingDraft,
} from "@/features/shopper/bookings";
import {
  findService,
  serviceModes,
  type ServiceListing,
} from "@/features/shopper/services";
import {
  BookingReferencePhotos,
  type BookingPhoto,
} from "./BookingReferencePhotos";
import { BookingRequestFields } from "./BookingRequestFields";
import { ServiceRequestConversation } from "./ServiceRequestConversation";

const sectionClass = "space-y-4 rounded-xl border bg-card p-4 sm:p-5";

export default function ServiceBookingPage() {
  const { serviceId } = useParams();
  const { state } = useLocation();
  const session = useSession();
  const service = findService(serviceId);
  if (!service)
    return (
      <section className="py-10 text-center">
        <h1 className="font-heading text-3xl font-bold">Service not found</h1>
        <p className="mt-3 text-muted-foreground">
          Choose an available service before preparing a request.
        </p>
        <Button asChild size="touch" className="mt-5">
          <Link to="/services">Browse services</Link>
        </Button>
      </section>
    );
  return (
    <BookingRequest
      key={`${service.id}:${session?.user.id ?? "guest"}`}
      service={service}
      name={session?.user.name ?? ""}
      catalogueSearch={
        typeof state?.catalogueSearch === "string"
          ? state.catalogueSearch
          : undefined
      }
    />
  );
}

function BookingRequest({
  service,
  name,
  catalogueSearch,
}: {
  service: ServiceListing;
  name: string;
  catalogueSearch?: string;
}) {
  const navigate = useNavigate();
  const session = useSession();
  const requestsPath = session
    ? "/account/service-requests"
    : "/service-requests";
  const [addresses] = useState(() => readDeliveryAddresses());
  const [clock] = useState(kenyaNow);
  const [draft, setDraft] = useState<BookingDraft>(() => {
    const restored = readBookingDraft(service.id);
    if (restored)
      return {
        ...restored,
        addressId: addresses.some(({ id }) => id === restored.addressId)
          ? restored.addressId
          : "",
      };
    const address = addresses.find((entry) => entry.isDefault) ?? addresses[0];
    return {
      serviceId: service.id,
      mode: service.modes[0] ?? "",
      preferredDate: "",
      timeWindow: "",
      description: "",
      contactName: address?.recipient ?? name,
      phone: address?.phone ?? "",
      addressId: address?.id ?? "",
      address: address?.address ?? "",
      instructions:
        service.modes[0] === "drop-off" ? "" : (address?.instructions ?? ""),
    };
  });
  const [photos, setPhotos] = useState<BookingPhoto[]>([]);
  const photoUrls = useRef(new Set<string>());
  const [reviewing, setReviewing] = useState(false);
  const [conversationOpen, setConversationOpen] = useState(false);
  const [conversationStarted, setConversationStarted] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const errorMessage = useRef<HTMLParagraphElement>(null);
  const needsAddress = draft.mode !== "drop-off";
  const selectedMode = serviceModes.find(({ value }) => value === draft.mode);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    heading.current?.focus({ preventScroll: true });
  }, [reviewing, conversationOpen]);
  useEffect(() => {
    const urls = photoUrls.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, []);
  useEffect(() => {
    if (error) errorMessage.current?.focus();
  }, [error]);

  function update(key: keyof BookingDraft, value: string) {
    setDraft((current) => ({
      ...current,
      [key]: value,
      ...(key === "address" ? { addressId: "" } : {}),
      ...(key === "mode" && value === "drop-off" ? { instructions: "" } : {}),
    }));
    setError("");
    setMessage("");
  }
  function chooseAddress(id: string) {
    const address = addresses.find((entry) => entry.id === id);
    setDraft((current) => ({
      ...current,
      addressId: address?.id ?? "",
      address: address?.address ?? "",
      contactName: address?.recipient ?? current.contactName,
      phone: address?.phone ?? current.phone,
      instructions: address?.instructions ?? "",
    }));
    setError("");
    setMessage("");
  }
  function addPhotos(files: File[]) {
    if (photos.length + files.length > 3) {
      setError("Add up to 3 reference photos.");
      return;
    }
    if (
      files.some(
        (file) =>
          !["image/jpeg", "image/png", "image/webp"].includes(file.type),
      )
    ) {
      setError("Choose JPG, PNG or WebP photos.");
      return;
    }
    if (files.some((file) => file.size > 5 * 1024 * 1024)) {
      setError("Each reference photo must be 5 MB or smaller.");
      return;
    }
    const additions = files.map((file) => {
      const url = URL.createObjectURL(file);
      photoUrls.current.add(url);
      return { id: crypto.randomUUID(), name: file.name, url, file };
    });
    setPhotos((current) => [...current, ...additions]);
    setError("");
    setMessage("");
  }
  function removePhoto(id: string) {
    const photo = photos.find((entry) => entry.id === id);
    if (photo) {
      URL.revokeObjectURL(photo.url);
      photoUrls.current.delete(photo.url);
    }
    setPhotos((current) => current.filter((entry) => entry.id !== id));
    setError("");
  }
  function saveDraft() {
    if (saveBookingDraft(draft)) {
      setMessage(
        photos.length
          ? "Text draft saved in this browser. Reattach photos after reopening it. No request has been sent."
          : "Draft saved in this browser. No request has been sent.",
      );
      setError("");
      navigate(requestsPath + "?tab=drafts", { state: { draftSaved: true } });
    } else {
      setError(
        "This browser could not save your draft. Your entries are still available in this tab.",
      );
      setMessage("");
    }
  }
  function review(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const clean = {
      ...draft,
      description: draft.description.trim(),
      contactName: draft.contactName.trim(),
      phone: draft.phone.trim(),
      address: draft.address.trim(),
      instructions: draft.instructions.trim(),
    };
    const validation = bookingValidation(clean, service.modes);
    if (validation) {
      setError(validation);
      return;
    }
    setDraft(clean);
    setError("");
    setMessage("");
    setReviewing(true);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button asChild variant="ghost" size="touch">
          <Link
            to={"/services/" + encodeURIComponent(service.id)}
            state={{ catalogueSearch }}
          >
            <ArrowLeft aria-hidden="true" /> Back to service
          </Link>
        </Button>
        <Link
          to={requestsPath}
          className="text-sm font-semibold text-primary underline"
        >
          Your service requests &amp; drafts
        </Link>
      </div>
      <div>
        <h1
          ref={heading}
          tabIndex={-1}
          className="scroll-mt-28 font-heading text-3xl font-bold outline-none sm:text-4xl"
        >
          {conversationOpen
            ? "Discuss your service request"
            : reviewing
              ? "Review your quote request"
              : "Request a quote"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Share the work, agree a written quote, then accept and pay to confirm.
        </p>
      </div>
      <ol
        aria-label="Service request steps"
        className="flex flex-wrap gap-3 text-sm"
      >
        <li
          aria-current={!reviewing ? "step" : undefined}
          className={
            !reviewing ? "font-semibold text-primary" : "text-muted-foreground"
          }
        >
          1. Request details
        </li>
        <li aria-hidden="true">/</li>
        <li
          aria-current={reviewing && !conversationOpen ? "step" : undefined}
          className={
            reviewing && !conversationOpen
              ? "font-semibold text-primary"
              : "text-muted-foreground"
          }
        >
          2. Review
        </li>
        <li aria-hidden="true">/</li>
        <li
          aria-current={conversationOpen ? "step" : undefined}
          className={
            conversationOpen
              ? "font-semibold text-primary"
              : "text-muted-foreground"
          }
        >
          3. Discuss &amp; quote
        </li>
        <li aria-hidden="true">/</li>
        <li className="text-muted-foreground">4. Pay &amp; book</li>
      </ol>
      <p className="rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">
        Quote-request preview. No request is sent, payment taken or appointment
        reserved.
      </p>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="min-w-0 space-y-5">
          {conversationStarted && (
            <div hidden={!conversationOpen}>
              <ServiceRequestConversation
                service={service}
                draft={draft}
                photos={photos}
                onBack={() => setConversationOpen(false)}
              />
            </div>
          )}
          {conversationOpen ? null : reviewing ? (
            <>
              <section className={sectionClass}>
                <h2 className="font-heading text-xl font-bold">
                  Your preferred arrangement
                </h2>
                <dl className="space-y-4 text-sm">
                  <div>
                    <dt className="text-muted-foreground">Service option</dt>
                    <dd className="mt-1 font-semibold">
                      {selectedMode?.label}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Preferred date</dt>
                    <dd className="mt-1 font-semibold">
                      {formatBookingDate(draft.preferredDate)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">
                      Preferred time (EAT)
                    </dt>
                    <dd className="mt-1 font-semibold">
                      {
                        bookingTimeWindows.find(
                          ({ value }) => value === draft.timeWindow,
                        )?.label
                      }
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground">Work description</dt>
                    <dd className="mt-1 whitespace-pre-wrap wrap-anywhere">
                      {draft.description}
                    </dd>
                  </div>
                </dl>
              </section>
              <section className={sectionClass}>
                <h2 className="font-heading text-xl font-bold">
                  Contact and location
                </h2>
                <p className="font-semibold">{draft.contactName}</p>
                <p className="text-sm">{draft.phone}</p>
                {needsAddress ? (
                  <p className="whitespace-pre-wrap text-sm wrap-anywhere">
                    {draft.address}
                  </p>
                ) : (
                  <p className="text-sm">
                    Drop-off at {service.provider.businessName},{" "}
                    {service.provider.locality}. The provider will confirm the
                    exact location.
                  </p>
                )}
                {draft.instructions && (
                  <div>
                    <p className="text-sm font-semibold">Access notes</p>
                    <p className="mt-1 whitespace-pre-wrap text-sm text-muted-foreground wrap-anywhere">
                      {draft.instructions}
                    </p>
                  </div>
                )}
              </section>
              <section className={sectionClass}>
                <h2 className="font-heading text-xl font-bold">
                  Reference photos
                </h2>
                {photos.length ? (
                  <BookingReferencePhotos photos={photos} readOnly />
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No reference photos attached.
                  </p>
                )}
              </section>
              <section className={sectionClass}>
                <h2 className="font-heading text-xl font-bold">
                  Before the booking is confirmed
                </h2>
                <p className="text-sm text-muted-foreground">
                  Discuss the work with the provider in a conversation attached
                  to this request. The provider sends an itemised quote with the
                  scope, total, appointment, turnaround and expiry. You can
                  request changes, decline or accept it. Accepting and paying
                  confirms the booking; a starting price is not the final total.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="touch"
                    onClick={() => {
                      setReviewing(false);
                      setConversationStarted(false);
                      setMessage("");
                    }}
                  >
                    Edit request
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="touch"
                    onClick={saveDraft}
                  >
                    Save and finish later
                  </Button>
                  <Button
                    type="button"
                    size="touch"
                    disabled
                    aria-describedby="booking-send-status"
                  >
                    Send quote request
                  </Button>
                  <details className="w-full rounded-lg border p-3">
                    <summary className="cursor-pointer text-sm font-semibold">
                      Try the conversation demo
                    </summary>
                    <p className="my-3 text-xs text-muted-foreground">
                      Development preview only. This does not submit a request
                      or create an active conversation.
                    </p>
                    <Button
                      type="button"
                      size="touch"
                      onClick={() => {
                        setConversationStarted(true);
                        setConversationOpen(true);
                      }}
                    >
                      Preview conversation &amp; quote
                    </Button>
                  </details>
                </div>
                <p
                  id="booking-send-status"
                  className="text-xs text-muted-foreground"
                >
                  Sending requests needs the booking API. Explore the
                  conversation with a clearly labelled sample quote instead.
                  Editing this request starts a new conversation preview.
                </p>
              </section>
            </>
          ) : (
            <form onSubmit={review} className="space-y-5">
              <BookingRequestFields
                draft={draft}
                service={service}
                addresses={addresses}
                clock={clock}
                onChange={update}
                onAddress={chooseAddress}
                photos={photos}
                onPhotos={addPhotos}
                onRemovePhoto={removePhoto}
              />
              <div className="flex flex-wrap justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="touch"
                  onClick={saveDraft}
                >
                  Save and finish later
                </Button>
                <Button type="submit" size="touch">
                  Review request <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </form>
          )}
          <p
            ref={errorMessage}
            tabIndex={-1}
            role="alert"
            className={
              error
                ? "scroll-mt-28 rounded-lg bg-destructive/10 p-3 text-sm text-destructive outline-none"
                : "sr-only"
            }
          >
            {error}
          </p>
          <p role="status" className="text-sm text-primary">
            {message}
          </p>
        </div>
        <aside
          aria-label="Requested service"
          className="order-first space-y-4 rounded-xl border bg-card p-5 lg:sticky lg:top-24 lg:order-last"
        >
          <div className="flex items-start gap-3">
            <h2 className="min-w-0 flex-1 font-heading text-xl font-bold">
              {service.name}
            </h2>
            <WishlistButton item={service} kind="service" />
          </div>
          <p className="text-sm">{service.provider.businessName}</p>
          <p className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            {service.provider.locality}
          </p>
          <div className="border-y py-4">
            <ServicePrice service={service} />
            <p className="mt-2 text-xs text-muted-foreground">
              Advertised starting price, not a confirmed booking total.
            </p>
          </div>
          <p className="flex items-start gap-2 text-sm text-muted-foreground">
            <CalendarDays
              aria-hidden="true"
              className="mt-0.5 size-4 shrink-0"
            />
            Your preferred time is subject to provider confirmation.
          </p>
          <p className="flex items-start gap-2 text-sm text-muted-foreground">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            Agree the scope and quote before confirming the appointment.
          </p>
        </aside>
      </div>
    </div>
  );
}
