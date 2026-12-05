import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { DeliveryAddress } from "@/features/shopper/addresses";
import {
  bookingTimeWindows,
  type BookingDraft,
  type kenyaNow,
} from "@/features/shopper/bookings";
import { serviceModes, type ServiceListing } from "@/features/shopper/services";
import {
  BookingReferencePhotos,
  type BookingPhoto,
} from "./BookingReferencePhotos";

const fieldClass =
  "mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const sectionClass = "space-y-4 rounded-xl border bg-card p-4 sm:p-5";

export function BookingRequestFields({
  draft,
  service,
  addresses,
  clock,
  onChange,
  onAddress,
  photos,
  onPhotos,
  onRemovePhoto,
}: {
  draft: BookingDraft;
  service: ServiceListing;
  addresses: readonly DeliveryAddress[];
  clock: ReturnType<typeof kenyaNow>;
  onChange: (key: keyof BookingDraft, value: string) => void;
  onAddress: (id: string) => void;
  photos: readonly BookingPhoto[];
  onPhotos: (files: File[]) => void;
  onRemovePhoto: (id: string) => void;
}) {
  const needsAddress = draft.mode !== "drop-off";
  return (
    <>
      <section className={sectionClass}>
        <h2 className="font-heading text-xl font-bold">Service arrangement</h2>
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-semibold">
            How would you like the service?
          </legend>
          {serviceModes
            .filter(({ value }) => service.modes.includes(value))
            .map(({ value, label }) => (
              <label
                key={value}
                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-lg border px-3 py-2 has-checked:border-primary has-checked:bg-secondary/50"
              >
                <input
                  type="radio"
                  name="service-mode"
                  value={value}
                  checked={draft.mode === value}
                  onChange={() => onChange("mode", value)}
                  className="size-4 accent-primary"
                  required
                />
                <span className="text-sm font-medium">{label}</span>
              </label>
            ))}
        </fieldset>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold" htmlFor="booking-date">
            Preferred date
            <input
              id="booking-date"
              type="date"
              required
              min={clock.date}
              value={draft.preferredDate}
              onChange={(event) =>
                onChange("preferredDate", event.target.value)
              }
              className={fieldClass}
            />
          </label>
          <div>
            <label id="booking-time-label" className="text-sm font-semibold">
              Preferred time window
            </label>
            <Select
              name="time-window"
              required
              value={draft.timeWindow}
              onValueChange={(value) => onChange("timeWindow", value)}
            >
              <SelectTrigger
                aria-labelledby="booking-time-label"
                className="mt-1.5 min-h-11 w-full bg-background"
              >
                <SelectValue placeholder="Choose a time window" />
              </SelectTrigger>
              <SelectContent>
                {bookingTimeWindows.map(({ value, label, endMinute }) => (
                  <SelectItem
                    key={value}
                    value={value}
                    disabled={
                      draft.preferredDate === clock.date &&
                      endMinute <= clock.minute
                    }
                  >
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Times are in Kenya time (EAT). The provider must confirm an available
          appointment.
        </p>
      </section>
      <section className={sectionClass}>
        <h2 className="font-heading text-xl font-bold">
          Tell the provider what you need
        </h2>
        <div>
          <label
            className="block text-sm font-semibold"
            htmlFor="booking-description"
          >
            Work description
          </label>
          <textarea
            id="booking-description"
            required
            minLength={20}
            maxLength={2000}
            rows={5}
            value={draft.description}
            onChange={(event) => onChange("description", event.target.value)}
            placeholder="Describe the work and the details that will help the provider prepare a quote."
            className={fieldClass + " resize-y"}
          />
        </div>
        <p className="text-xs text-muted-foreground">
          At least 20 characters. Include quantities or measurements where
          useful.
        </p>
        <BookingReferencePhotos
          photos={photos}
          onFiles={onPhotos}
          onRemove={onRemovePhoto}
        />
      </section>
      <section className={sectionClass}>
        <h2 className="font-heading text-xl font-bold">
          Contact and{" "}
          {needsAddress
            ? draft.mode === "pickup"
              ? "pickup address"
              : "service address"
            : "drop-off"}
        </h2>
        {needsAddress && (
          <div>
            <label id="booking-address-label" className="text-sm font-semibold">
              Saved address
            </label>
            <Select
              value={draft.addressId || "new"}
              onValueChange={(value) => onAddress(value === "new" ? "" : value)}
            >
              <SelectTrigger
                aria-labelledby="booking-address-label"
                className="mt-1.5 min-h-11 w-full bg-background"
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {addresses.map((address) => (
                  <SelectItem key={address.id} value={address.id}>
                    {address.label}
                    {address.isDefault ? " (default)" : ""}
                  </SelectItem>
                ))}
                <SelectItem value="new">Use another address</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <label htmlFor="booking-name" className="text-sm font-semibold">
            Contact name
            <input
              id="booking-name"
              required
              maxLength={100}
              autoComplete="name"
              value={draft.contactName}
              onChange={(event) => onChange("contactName", event.target.value)}
              className={fieldClass}
            />
          </label>
          <label htmlFor="booking-phone" className="text-sm font-semibold">
            Phone number
            <input
              id="booking-phone"
              type="tel"
              required
              maxLength={20}
              pattern="[+]?[0-9 ()-]{7,19}"
              autoComplete="tel"
              value={draft.phone}
              onChange={(event) => onChange("phone", event.target.value)}
              className={fieldClass}
            />
          </label>
        </div>
        {needsAddress ? (
          <>
            <div>
              <label
                htmlFor="booking-address"
                className="block text-sm font-semibold"
              >
                {draft.mode === "pickup" ? "Pickup address" : "Service address"}
              </label>
              <textarea
                id="booking-address"
                required
                maxLength={500}
                rows={3}
                autoComplete="street-address"
                value={draft.address}
                onChange={(event) => onChange("address", event.target.value)}
                className={fieldClass + " resize-y"}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              A new address entered here is only for this request; it does not
              change your saved address book.
            </p>
          </>
        ) : (
          <div className="rounded-lg bg-secondary/40 p-3 text-sm">
            <p className="font-semibold">{service.provider.businessName}</p>
            <p className="mt-1 text-muted-foreground">
              {service.provider.locality}. Confirm the exact drop-off location
              and opening hours with the provider.
            </p>
          </div>
        )}
        <div>
          <label
            htmlFor="booking-instructions"
            className="block text-sm font-semibold"
          >
            Access notes (optional)
          </label>
          <textarea
            id="booking-instructions"
            maxLength={500}
            rows={2}
            value={draft.instructions}
            onChange={(event) => onChange("instructions", event.target.value)}
            placeholder={
              needsAddress
                ? "Landmarks, gate access or other useful instructions"
                : "Anything else the provider should know"
            }
            className={fieldClass + " resize-y"}
          />
        </div>
      </section>
    </>
  );
}
