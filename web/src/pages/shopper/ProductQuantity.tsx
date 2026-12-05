import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { formatProductPrice } from "@/features/shopper/products";
import { calculateSubtotal } from "@/features/shopper/purchase";

export function ProductQuantity({ price, maximum }: { price: number; maximum: number }) {
  const inputId = useId();
  const [entry, setEntry] = useState("1");
  const amount = Number(entry) || 1;

  return (
    <div className="mt-5 rounded-lg border bg-background p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <label htmlFor={inputId} className="text-sm font-semibold">Quantity</label>
        <div className="flex items-center gap-1 rounded-lg border bg-card">
          <Button type="button" variant="ghost" size="touch-icon" aria-label="Decrease quantity" disabled={amount <= 1} onClick={() => setEntry(String(amount - 1))}>
            <Minus aria-hidden="true" className="size-4" />
          </Button>
          <input
            id={inputId}
            type="number"
            inputMode="numeric"
            min={1}
            max={maximum}
            step={1}
            value={entry}
            onChange={(event) => {
              const value = event.currentTarget.valueAsNumber;
              setEntry(Number.isFinite(value) ? String(Math.min(maximum, Math.max(1, Math.trunc(value)))) : "");
            }}
            onBlur={() => { if (entry === "") setEntry("1"); }}
            className="h-11 w-16 rounded-sm bg-transparent text-center text-base font-semibold tabular-nums focus-visible:outline-ring [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <Button type="button" variant="ghost" size="touch-icon" aria-label="Increase quantity" disabled={amount >= maximum} onClick={() => setEntry(String(amount + 1))}>
            <Plus aria-hidden="true" className="size-4" />
          </Button>
        </div>
      </div>

      <p className="mt-3 flex items-center justify-between gap-2 border-t pt-3 text-sm" aria-live="polite">
        <span>Subtotal</span>
        <strong className="text-base tabular-nums">{formatProductPrice(calculateSubtotal(price, amount, 1))}</strong>
      </p>
    </div>
  );
}
