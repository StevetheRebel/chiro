import { ArrowLeft, ArrowRight, Check, MapPin, Store } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "react-router";
import { ProductPhoto } from "@/components/shared/ProductPhoto";
import { Button } from "@/components/ui/button";
import {
  getCartLines,
  getCartQuantityLimit,
  useCart,
} from "@/features/shopper/cart";
import { useSession } from "@/features/auth/session";
import {
  readDeliveryAddresses,
  saveDeliveryAddresses,
} from "@/features/shopper/addresses";
import { formatProductPrice } from "@/features/shopper/products";

const fieldClass =
  "mt-1.5 min-h-11 w-full rounded-lg border border-input bg-background px-3 py-2 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const sectionClass = "rounded-xl border bg-card p-4 sm:p-5";

export default function CheckoutPage() {
  const session = useSession();
  return <CheckoutContent key={session?.user.id ?? "guest"} />;
}

function CheckoutContent() {
  const items = useCart();
  const lines = getCartLines(items);
  const [addresses, setAddresses] = useState(readDeliveryAddresses);
  const defaultAddress =
    addresses.find((entry) => entry.isDefault) ?? addresses[0];
  const [selectedId, setSelectedId] = useState(defaultAddress?.id ?? "");
  const [address, setAddress] = useState(defaultAddress?.address ?? "");
  const [phone, setPhone] = useState(defaultAddress?.phone ?? "");
  const [recipient, setRecipient] = useState(defaultAddress?.recipient ?? "");
  const [label, setLabel] = useState("");
  const [instructions, setInstructions] = useState(
    defaultAddress?.instructions ?? "",
  );
  const [saveAddress, setSaveAddress] = useState(false);
  const [makeDefault, setMakeDefault] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [error, setError] = useState("");
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  const subtotal =
    lines.reduce((total, line) => total + Math.round(line.total * 100), 0) /
    100;
  const count = lines.reduce((total, { item }) => total + item.quantity, 0);
  const hasStockIssue = lines.some(
    ({ item, product, size }) =>
      item.quantity > getCartQuantityLimit(items, product, size),
  );
  const stores = new Map<string, typeof lines>();
  for (const line of lines) {
    const key = JSON.stringify([line.product.vendor, line.product.locality]);
    const group = stores.get(key) ?? [];
    group.push(line);
    stores.set(key, group);
  }

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  useEffect(() => {
    if (reviewing) reviewHeading.current?.focus();
  }, [reviewing]);

  function chooseAddress(id: string) {
    const entry = addresses.find((item) => item.id === id);
    setSelectedId(id);
    setAddress(entry?.address ?? "");
    setPhone(entry?.phone ?? "");
    setRecipient(entry?.recipient ?? "");
    setInstructions(entry?.instructions ?? "");
    setLabel("");
    setError("");
  }

  function reviewOrder(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !address.trim() ||
      !recipient.trim() ||
      (!selectedId && !label.trim())
    ) {
      setError("Enter a recipient name, address label and delivery address.");
      return;
    }
    if (hasStockIssue) {
      setError(
        "Some items exceed the available quantity. Update your cart to continue.",
      );
      return;
    }
    if (!selectedId && saveAddress) {
      const entry = {
        id: Array.from(crypto.getRandomValues(new Uint32Array(4)), (value) =>
          value.toString(16),
        ).join("-"),
        label: label.trim(),
        recipient: recipient.trim(),
        phone: phone.trim(),
        address: address.trim(),
        instructions: instructions.trim(),
        isDefault: makeDefault || addresses.length === 0,
      };
      const next = [
        ...addresses.map((item) =>
          entry.isDefault ? { ...item, isDefault: false } : item,
        ),
        entry,
      ];
      if (!saveDeliveryAddresses(next)) {
        setError(
          "This browser could not save the address. Uncheck Save to my addresses to continue for this order.",
        );
        return;
      }
      setAddresses(next);
      setSelectedId(entry.id);
    }
    setError("");
    setReviewing(true);
  }

  if (lines.length === 0) {
    return (
      <section className={sectionClass + " space-y-3 text-center"}>
        <h1 className="font-heading text-3xl font-bold">Your cart is empty</h1>
        <p className="text-muted-foreground">
          Add a product before continuing to checkout.
        </p>
        <Button asChild variant="marketplace" size="touch">
          <Link to="/products">
            Browse products <ArrowRight aria-hidden="true" />
          </Link>
        </Button>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl">
          Checkout
        </h1>
        <Button asChild variant="ghost" size="touch">
          <Link to="/cart">
            <ArrowLeft aria-hidden="true" /> Edit cart
          </Link>
        </Button>
      </div>
      <ol
        aria-label="Checkout progress"
        className="flex flex-wrap gap-x-6 gap-y-2 text-sm"
      >
        <li
          aria-current={!reviewing ? "step" : undefined}
          className={!reviewing ? "font-semibold" : "text-muted-foreground"}
        >
          Delivery details
        </li>
        <li
          aria-current={reviewing ? "step" : undefined}
          className={reviewing ? "font-semibold" : "text-muted-foreground"}
        >
          Review order
        </li>
      </ol>
      <p className="rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">
        Checkout preview using your sample cart. Order placement will be
        available when sign-in and the live cart are connected.
      </p>

      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(16rem,1fr)]">
        <div className="min-w-0 space-y-4">
          {hasStockIssue && (
            <div
              role="alert"
              className="rounded-lg border border-destructive/40 bg-card p-4 text-sm"
            >
              Some items exceed the available quantity.{" "}
              <Link to="/cart" className="font-semibold underline">
                Update your cart
              </Link>{" "}
              to continue.
            </div>
          )}

          {!reviewing ? (
            <form
              id="checkout-details"
              onSubmit={reviewOrder}
              className={sectionClass + " space-y-4"}
            >
              <h2 className="flex items-center gap-2 font-heading text-xl font-bold">
                <MapPin aria-hidden="true" className="size-5" /> Delivery
                details
              </h2>
              {addresses.length > 0 && (
                <fieldset className="space-y-2">
                  <legend className="mb-2 text-sm font-semibold">
                    Choose a delivery address
                  </legend>
                  {addresses.map((entry) => (
                    <label
                      key={entry.id}
                      className="flex min-h-11 cursor-pointer items-start gap-3 rounded-lg border p-3 has-checked:border-primary has-checked:bg-secondary/30"
                    >
                      <input
                        type="radio"
                        name="saved-address"
                        value={entry.id}
                        checked={selectedId === entry.id}
                        onChange={() => chooseAddress(entry.id)}
                        className="mt-1 size-4 accent-primary"
                      />
                      <span className="min-w-0 text-sm">
                        <span className="font-semibold">
                          {entry.label}
                          {entry.isDefault && " · Default"}
                        </span>
                        <span className="mt-1 block">
                          {entry.recipient} · {entry.phone}
                        </span>
                        <span className="block wrap-anywhere text-muted-foreground">
                          {entry.address}
                        </span>
                      </span>
                    </label>
                  ))}
                  <Button
                    type="button"
                    variant="outline"
                    size="touch"
                    onClick={() => chooseAddress("")}
                  >
                    Add a new address
                  </Button>
                </fieldset>
              )}
              {selectedId ? (
                <div className="space-y-2">
                  <p className="text-sm whitespace-pre-line wrap-anywhere text-muted-foreground">
                    {instructions}
                  </p>
                  {!addresses.find((entry) => entry.id === selectedId)
                    ?.isDefault && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="touch"
                      onClick={() => {
                        const next = addresses.map((entry) => ({
                          ...entry,
                          isDefault: entry.id === selectedId,
                        }));
                        if (saveDeliveryAddresses(next)) setAddresses(next);
                        else
                          setError(
                            "This browser could not save your default address.",
                          );
                      }}
                    >
                      Make default
                    </Button>
                  )}
                </div>
              ) : (
                <>
                  <div>
                    <label
                      htmlFor="address-label"
                      className="text-sm font-semibold"
                    >
                      Address label
                    </label>
                    <input
                      id="address-label"
                      maxLength={40}
                      required
                      value={label}
                      onChange={(event) => setLabel(event.target.value)}
                      placeholder="Home or Work"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="delivery-recipient"
                      className="text-sm font-semibold"
                    >
                      Recipient name
                    </label>
                    <input
                      id="delivery-recipient"
                      autoComplete="name"
                      maxLength={100}
                      required
                      value={recipient}
                      onChange={(event) => setRecipient(event.target.value)}
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="delivery-phone"
                      className="text-sm font-semibold"
                    >
                      Phone number
                    </label>
                    <input
                      id="delivery-phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      maxLength={20}
                      pattern="[+]?[0-9 ()-]{7,19}"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      placeholder="e.g. 0712 345 678"
                      aria-describedby="phone-help"
                      className={fieldClass}
                    />
                    <p
                      id="phone-help"
                      className="mt-1 text-xs text-muted-foreground"
                    >
                      A number you can be reached on about your delivery.
                    </p>
                  </div>
                  <div>
                    <label
                      htmlFor="delivery-address"
                      className="text-sm font-semibold"
                    >
                      Delivery address
                    </label>
                    <textarea
                      id="delivery-address"
                      autoComplete="street-address"
                      required
                      maxLength={200}
                      rows={3}
                      value={address}
                      onChange={(event) => setAddress(event.target.value)}
                      placeholder="Area, street, building or house number"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="delivery-instructions"
                      className="text-sm font-semibold"
                    >
                      Delivery instructions{" "}
                      <span className="font-normal text-muted-foreground">
                        (optional)
                      </span>
                    </label>
                    <textarea
                      id="delivery-instructions"
                      maxLength={300}
                      rows={2}
                      value={instructions}
                      onChange={(event) => setInstructions(event.target.value)}
                      placeholder="A nearby landmark or how to find the entrance"
                      className={fieldClass}
                    />
                  </div>
                  <label className="flex min-h-11 items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={saveAddress}
                      onChange={(event) => setSaveAddress(event.target.checked)}
                      className="size-4 accent-primary"
                    />
                    Save to my addresses
                  </label>
                  {saveAddress && (
                    <label className="flex min-h-11 items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={makeDefault || addresses.length === 0}
                        disabled={addresses.length === 0}
                        onChange={(event) =>
                          setMakeDefault(event.target.checked)
                        }
                        className="size-4 accent-primary"
                      />
                      Make default
                    </label>
                  )}
                </>
              )}
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
            </form>
          ) : (
            <section className={sectionClass + " space-y-3"}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2
                  ref={reviewHeading}
                  tabIndex={-1}
                  className="scroll-mt-24 font-heading text-xl font-bold focus-visible:outline-ring"
                >
                  Review delivery details
                </h2>
                <Button
                  type="button"
                  variant="ghost"
                  size="touch"
                  onClick={() => setReviewing(false)}
                >
                  Edit details
                </Button>
              </div>
              <dl className="space-y-3 text-sm">
                <div>
                  <dt className="font-semibold">Recipient</dt>
                  <dd>{recipient}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Phone number</dt>
                  <dd className="mt-1 text-muted-foreground">{phone}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Delivery address</dt>
                  <dd className="mt-1 whitespace-pre-line wrap-anywhere text-muted-foreground">
                    {address.trim()}
                  </dd>
                </div>
                {instructions.trim() && (
                  <div>
                    <dt className="font-semibold">Delivery instructions</dt>
                    <dd className="mt-1 whitespace-pre-line wrap-anywhere text-muted-foreground">
                      {instructions.trim()}
                    </dd>
                  </div>
                )}
              </dl>
            </section>
          )}

          <section className={sectionClass + " space-y-3"}>
            <h2 className="font-heading text-xl font-bold">Your items</h2>
            <p className="text-sm text-muted-foreground">
              Each shop prepares its items separately. Preparation and travel
              time can lead to different delivery times.
            </p>
            {[...stores.entries()].map(([key, group]) => (
              <section key={key} className="border-t pt-3">
                <h3 className="flex items-center gap-2 font-semibold">
                  <Store aria-hidden="true" className="size-4 shrink-0" />
                  {group[0].product.vendor}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {group[0].product.locality}
                </p>
                <ul className="mt-2 divide-y">
                  {group.map(({ item, product, size, price, total }) => (
                    <li
                      key={JSON.stringify([item.productId, item.sizeId])}
                      className="flex items-start gap-3 py-3"
                    >
                      <ProductPhoto
                        image={product.image}
                        className="size-12 shrink-0 rounded-md"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold wrap-anywhere">
                          {product.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {item.quantity} × {size?.label ?? product.unit} ·{" "}
                          {formatProductPrice(price)} each
                        </p>
                      </div>
                      <strong className="text-right text-sm tabular-nums">
                        {formatProductPrice(total)}
                      </strong>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </section>
        </div>

        <aside
          aria-labelledby="checkout-summary"
          className={sectionClass + " lg:sticky lg:top-24"}
        >
          <h2 id="checkout-summary" className="font-heading text-xl font-bold">
            Order summary
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-3">
              <dt>Items</dt>
              <dd>{count}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>Products subtotal</dt>
              <dd className="font-semibold tabular-nums">
                {formatProductPrice(subtotal)}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>Delivery fee</dt>
              <dd className="text-muted-foreground">To be confirmed</dd>
            </div>
          </dl>
          <p className="mt-3 border-t pt-3 text-sm text-muted-foreground">
            Delivery charges and payment options will be confirmed before you
            place an order.
          </p>
          {reviewing ? (
            <>
              <Button
                type="button"
                variant="secondary"
                size="touch"
                disabled
                aria-describedby="place-order-status"
                className="mt-4 w-full"
              >
                Place order <Check aria-hidden="true" />
              </Button>
              <p
                id="place-order-status"
                className="mt-2 text-xs text-muted-foreground"
              >
                Order placement is unavailable in this preview. Your cart is
                saved.
              </p>
            </>
          ) : (
            <Button
              type="submit"
              form="checkout-details"
              variant="marketplace"
              size="touch"
              disabled={hasStockIssue}
              className="mt-4 w-full"
            >
              Review order <ArrowRight aria-hidden="true" />
            </Button>
          )}
        </aside>
      </div>
    </div>
  );
}
