import { getSessionUserId } from "@/features/auth/session";

export type DeliveryAddress = {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  address: string;
  instructions: string;
  isDefault: boolean;
};

function addressKey(preview = false) {
  if (preview) return "chiro.preview-addresses.design";
  const userId = getSessionUserId();
  return userId === undefined
    ? "chiro.preview-addresses.v1"
    : "chiro.preview-addresses.user." + userId;
}

export function readDeliveryAddresses(preview = false): DeliveryAddress[] {
  try {
    const raw: unknown = JSON.parse(
      localStorage.getItem(addressKey(preview)) ?? "[]",
    );
    if (!Array.isArray(raw)) return [];
    return raw.filter(
      (entry): entry is DeliveryAddress =>
        entry &&
        typeof entry.id === "string" &&
        typeof entry.label === "string" &&
        typeof entry.recipient === "string" &&
        typeof entry.phone === "string" &&
        typeof entry.address === "string" &&
        typeof entry.instructions === "string" &&
        typeof entry.isDefault === "boolean",
    );
  } catch {
    return [];
  }
}

export function saveDeliveryAddresses(
  addresses: readonly DeliveryAddress[],
  preview = false,
) {
  try {
    localStorage.setItem(addressKey(preview), JSON.stringify(addresses));
    return true;
  } catch {
    return false;
  }
}
