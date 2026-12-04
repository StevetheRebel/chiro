import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function ProductQuantity({ maximum, quantity, onChange, label = "Quantity in cart" }: {
  maximum: number;
  quantity: number;
  onChange: (quantity: number) => void;
  label?: string;
}) {
  return (
    <div role="group" aria-label={label} className="mt-4 flex min-h-12 flex-wrap items-center gap-3">
      <Button type="button" variant="marketplace" size="touch-icon" aria-label="Decrease quantity" onClick={() => onChange(quantity - 1)}>
        <Minus aria-hidden="true" className="size-4" />
      </Button>
      <span aria-label={label + ", " + quantity} className="min-w-6 text-center text-sm font-semibold tabular-nums">{quantity}</span>
      <Button type="button" variant="marketplace" size="touch-icon" aria-label="Increase quantity" disabled={quantity >= maximum} onClick={() => onChange(quantity + 1)}>
        <Plus aria-hidden="true" className="size-4" />
      </Button>
      <span role="status" className="text-sm text-muted-foreground">
        ({quantity} {quantity === 1 ? "item" : "items"} added)
      </span>
    </div>
  );
}
