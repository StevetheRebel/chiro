import { useState, type FormEvent } from "react";
import { MapPin, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  readDeliveryAddresses,
  saveDeliveryAddresses,
  type DeliveryAddress,
} from "@/features/shopper/addresses";

const emptyAddress: DeliveryAddress = {
  id: "",
  label: "",
  recipient: "",
  phone: "",
  address: "",
  instructions: "",
  isDefault: false,
};
const fieldClass =
  "mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export function AddressBook({
  name,
  preview = false,
}: {
  name: string;
  preview?: boolean;
}) {
  const [addresses, setAddresses] = useState(() =>
    readDeliveryAddresses(preview),
  );
  const [draft, setDraft] = useState<DeliveryAddress>();
  const [deleteId, setDeleteId] = useState<string>();
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function persist(next: DeliveryAddress[], success: string) {
    if (!saveDeliveryAddresses(next, preview)) {
      setError("This browser could not save your addresses. Please try again.");
      return false;
    }
    setAddresses(next);
    setError("");
    setMessage(success);
    return true;
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft) return;
    if (
      !draft.label.trim() ||
      !draft.recipient.trim() ||
      !draft.address.trim()
    ) {
      setError("Enter a label, recipient and delivery address.");
      return;
    }
    const entry = {
      ...draft,
      id:
        draft.id ||
        Array.from(crypto.getRandomValues(new Uint32Array(4)), (part) =>
          part.toString(16),
        ).join("-"),
      label: draft.label.trim(),
      recipient: draft.recipient.trim(),
      phone: draft.phone.trim(),
      address: draft.address.trim(),
      instructions: draft.instructions.trim(),
      isDefault: draft.isDefault || addresses.length === 0,
    };
    const next = addresses
      .filter((item) => item.id !== entry.id)
      .map((item) => ({ ...item }));
    next.push(entry);
    if (entry.isDefault)
      next.forEach((item) => {
        item.isDefault = item.id === entry.id;
      });
    if (persist(next, "Address saved.")) setDraft(undefined);
  }

  return (
    <section
      aria-labelledby="address-book-title"
      className="rounded-xl border bg-card p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="address-book-title"
          className="flex items-center gap-2 font-heading text-xl font-bold"
        >
          <MapPin aria-hidden="true" className="size-5" /> My addresses
        </h2>
        {!draft && (
          <Button
            type="button"
            variant="outline"
            size="touch"
            onClick={() => {
              setDraft({
                ...emptyAddress,
                recipient: name,
                isDefault: !addresses.length,
              });
              setMessage("");
              setError("");
            }}
          >
            <Plus aria-hidden="true" /> Add address
          </Button>
        )}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">
        Your default address is preselected at checkout. These addresses are
        currently saved in this browser for your account.
      </p>
      <p role="status" className="mt-2 text-sm text-primary">
        {message}
      </p>
      {error && (
        <p role="alert" className="mt-2 text-sm text-destructive">
          {error}
        </p>
      )}

      {draft ? (
        <form onSubmit={save} className="mt-4 space-y-4">
          <h3 className="font-semibold">
            {draft.id ? "Edit address" : "Add delivery address"}
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="book-label" className="text-sm font-semibold">
                Address label
              </label>
              <input
                id="book-label"
                required
                maxLength={40}
                placeholder="Home or Work"
                value={draft.label}
                onChange={(event) =>
                  setDraft({ ...draft, label: event.target.value })
                }
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="book-name" className="text-sm font-semibold">
                Recipient name
              </label>
              <input
                id="book-name"
                required
                autoComplete="name"
                maxLength={100}
                value={draft.recipient}
                onChange={(event) =>
                  setDraft({ ...draft, recipient: event.target.value })
                }
                className={fieldClass}
              />
            </div>
          </div>
          <div>
            <label htmlFor="book-phone" className="text-sm font-semibold">
              Delivery phone number
            </label>
            <input
              id="book-phone"
              type="tel"
              autoComplete="tel"
              required
              pattern="[+]?[0-9 ()-]{7,19}"
              maxLength={20}
              value={draft.phone}
              onChange={(event) =>
                setDraft({ ...draft, phone: event.target.value })
              }
              className={fieldClass}
            />
          </div>
          <div>
            <label htmlFor="book-address" className="text-sm font-semibold">
              Delivery address
            </label>
            <textarea
              id="book-address"
              required
              maxLength={200}
              rows={3}
              autoComplete="street-address"
              value={draft.address}
              onChange={(event) =>
                setDraft({ ...draft, address: event.target.value })
              }
              className={fieldClass}
            />
          </div>
          <div>
            <label
              htmlFor="book-instructions"
              className="text-sm font-semibold"
            >
              Delivery instructions (optional)
            </label>
            <textarea
              id="book-instructions"
              maxLength={300}
              rows={2}
              value={draft.instructions}
              onChange={(event) =>
                setDraft({ ...draft, instructions: event.target.value })
              }
              className={fieldClass}
            />
          </div>
          <label className="flex min-h-11 items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="size-4 accent-primary"
              checked={draft.isDefault}
              onChange={(event) =>
                setDraft({ ...draft, isDefault: event.target.checked })
              }
              disabled={
                addresses.find((item) => item.id === draft.id)?.isDefault ||
                addresses.length === 0
              }
            />{" "}
            Make default
          </label>
          <div className="flex gap-2">
            <Button type="submit" size="touch">
              Save address
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="touch"
              onClick={() => {
                setDraft(undefined);
                setError("");
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      ) : addresses.length ? (
        <ul className="mt-4 divide-y">
          {addresses.map((entry) => (
            <li key={entry.id} className="py-4 first:pt-0 last:pb-0">
              <h3 className="flex flex-wrap items-center gap-2 font-semibold">
                {entry.label}
                {entry.isDefault && (
                  <span className="rounded-md bg-secondary px-2 py-1 text-xs text-secondary-foreground">
                    Default
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm">
                {entry.recipient} · {entry.phone}
              </p>
              <p className="mt-1 text-sm whitespace-pre-line wrap-anywhere text-muted-foreground">
                {entry.address}
              </p>
              {entry.instructions && (
                <p className="mt-1 text-sm wrap-anywhere text-muted-foreground">
                  {entry.instructions}
                </p>
              )}
              {deleteId === entry.id ? (
                <div className="mt-2 rounded-lg bg-muted p-3 text-sm">
                  <p>Remove {entry.label} from your addresses?</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="destructive"
                      size="touch"
                      onClick={() => {
                        const next = addresses.filter(
                          (item) => item.id !== entry.id,
                        );
                        if (entry.isDefault && next.length)
                          next[0] = { ...next[0], isDefault: true };
                        if (persist(next, "Address removed."))
                          setDeleteId(undefined);
                      }}
                    >
                      Remove address
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="touch"
                      onClick={() => setDeleteId(undefined)}
                    >
                      Keep address
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="mt-2 flex flex-wrap gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="touch"
                    onClick={() => {
                      setDraft({ ...entry });
                      setMessage("");
                      setError("");
                    }}
                  >
                    Edit {entry.label}
                  </Button>
                  {!entry.isDefault && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="touch"
                      onClick={() =>
                        persist(
                          addresses.map((item) => ({
                            ...item,
                            isDefault: item.id === entry.id,
                          })),
                          "Default address updated.",
                        )
                      }
                    >
                      Make {entry.label} default
                    </Button>
                  )}
                  <Button
                    type="button"
                    variant="ghost"
                    size="touch"
                    aria-label={"Remove " + entry.label}
                    onClick={() => setDeleteId(entry.id)}
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </Button>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-5 text-sm text-muted-foreground">
          Add your first delivery address to make checkout quicker.
        </p>
      )}
    </section>
  );
}
