import { getSessionUserId } from "@/features/auth/session";

export type BookingDraft = {
  serviceId: string;
  mode: string;
  preferredDate: string;
  timeWindow: string;
  description: string;
  contactName: string;
  phone: string;
  addressId: string;
  address: string;
  instructions: string;
};

export const bookingTimeWindows = [
  { value: "morning", label: "Morning, 8 am–12 pm", endMinute: 12 * 60 },
  { value: "afternoon", label: "Afternoon, 12–4 pm", endMinute: 16 * 60 },
  { value: "evening", label: "Evening, 4–6 pm", endMinute: 18 * 60 },
] as const;

export function kenyaNow() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const value = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";
  return {
    date: `${value("year")}-${value("month")}-${value("day")}`,
    minute: Number(value("hour")) * 60 + Number(value("minute")),
  };
}

const draftChanged = "chiro:booking-drafts-changed";
function draftPrefix() {
  return `chiro.booking-draft.v1.${getSessionUserId() ?? "guest"}.`;
}
function draftKey(serviceId: string) {
  return draftPrefix() + encodeURIComponent(serviceId);
}

export type SavedBookingDraft = { draft: BookingDraft; savedAt: string | null };
export function listBookingDrafts(): {
  drafts: SavedBookingDraft[];
  error: string;
} {
  try {
    const drafts: SavedBookingDraft[] = [];
    const prefix = draftPrefix();
    for (let index = 0; index < localStorage.length; index++) {
      const key = localStorage.key(index);
      if (!key?.startsWith(prefix)) continue;
      try {
        const id = decodeURIComponent(key.slice(prefix.length));
        if (draftKey(id) !== key) continue;
        const draft = readBookingDraft(id);
        if (!draft) continue;
        const record = JSON.parse(localStorage.getItem(key) ?? "null");
        const savedAt =
          typeof record?.savedAt === "string" &&
          Number.isFinite(Date.parse(record.savedAt))
            ? record.savedAt
            : null;
        drafts.push({ draft, savedAt });
      } catch {
        /* Skip corrupt entries without blocking other drafts. */
      }
    }
    return {
      drafts: drafts.sort(
        (a, b) =>
          (b.savedAt ?? "").localeCompare(a.savedAt ?? "") ||
          a.draft.serviceId.localeCompare(b.draft.serviceId),
      ),
      error: "",
    };
  } catch {
    return {
      drafts: [],
      error:
        "Your browser could not read saved drafts. Allow site storage and try again.",
    };
  }
}
export function subscribeBookingDrafts(listener: () => void) {
  function storage(event: StorageEvent) {
    if (event.key === null || event.key.startsWith(draftPrefix())) listener();
  }
  window.addEventListener("storage", storage);
  window.addEventListener(draftChanged, listener);
  return () => {
    window.removeEventListener("storage", storage);
    window.removeEventListener(draftChanged, listener);
  };
}
export function deleteBookingDraft(serviceId: string) {
  try {
    localStorage.removeItem(draftKey(serviceId));
    window.dispatchEvent(new Event(draftChanged));
    return true;
  } catch {
    return false;
  }
}

export function readBookingDraft(serviceId: string): BookingDraft | undefined {
  try {
    const raw: unknown = JSON.parse(
      localStorage.getItem(draftKey(serviceId)) ?? "null",
    );
    if (!raw || typeof raw !== "object") return;
    const fields: (keyof BookingDraft)[] = [
      "serviceId",
      "mode",
      "preferredDate",
      "timeWindow",
      "description",
      "contactName",
      "phone",
      "addressId",
      "address",
      "instructions",
    ];
    const record = raw as Record<string, unknown>;
    if (
      record.serviceId === serviceId &&
      fields.every(
        (field) =>
          typeof record[field] === "string" && record[field].length <= 2000,
      )
    ) {
      return Object.fromEntries(
        fields.map((field) => [field, record[field]]),
      ) as BookingDraft;
    }
  } catch {
    /* A corrupt draft must not block a new request. */
  }
}

export function saveBookingDraft(draft: BookingDraft) {
  try {
    localStorage.setItem(
      draftKey(draft.serviceId),
      JSON.stringify({ ...draft, savedAt: new Date().toISOString() }),
    );
    window.dispatchEvent(new Event(draftChanged));
    return true;
  } catch {
    return false;
  }
}

export function bookingValidation(
  draft: BookingDraft,
  allowedModes: readonly string[],
) {
  if (!allowedModes.includes(draft.mode))
    return "Choose a service option offered by this provider.";
  const now = kenyaNow();
  const date = new Date(draft.preferredDate + "T12:00:00+03:00");
  const calendarDate = Number.isNaN(date.getTime())
    ? ""
    : new Intl.DateTimeFormat("en-CA", {
        timeZone: "Africa/Nairobi",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(date);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(draft.preferredDate) ||
    calendarDate !== draft.preferredDate ||
    draft.preferredDate < now.date
  )
    return "Choose today or a future date.";
  const window = bookingTimeWindows.find(
    ({ value }) => value === draft.timeWindow,
  );
  if (
    !window ||
    (draft.preferredDate === now.date && window.endMinute <= now.minute)
  )
    return "Choose a preferred time window that has not ended.";
  if (draft.description.trim().length < 20)
    return "Describe the work in at least 20 characters.";
  if (draft.description.length > 2000)
    return "Keep the description within 2,000 characters.";
  if (!draft.contactName.trim()) return "Enter a contact name.";
  if (draft.contactName.length > 100)
    return "Keep the contact name within 100 characters.";
  if (!/^[+]?[0-9 ()-]{7,19}$/.test(draft.phone.trim()))
    return "Enter a valid contact phone number.";
  if (draft.mode !== "drop-off" && !draft.address.trim())
    return "Enter the address for the visit or pickup.";
  if (draft.address.length > 500 || draft.instructions.length > 500)
    return "Keep address and access notes within 500 characters each.";
  return "";
}

export function formatBookingDate(value: string) {
  return new Intl.DateTimeFormat("en-KE", {
    timeZone: "Africa/Nairobi",
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value + "T12:00:00+03:00"));
}
