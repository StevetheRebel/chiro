export type DeliveryAddress = {
  id: string;
  label: string;
  recipient: string;
  phone: string;
  address: string;
  instructions: string;
  isDefault: boolean;
};

const addressKey = "chiro.preview-addresses.v1";

export function readDeliveryAddresses(): DeliveryAddress[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(addressKey) ?? "[]");
    if (!Array.isArray(raw)) return [];
    return raw.filter((entry): entry is DeliveryAddress =>
      entry && typeof entry.id === "string" && typeof entry.label === "string" &&
      typeof entry.recipient === "string" && typeof entry.phone === "string" &&
      typeof entry.address === "string" && typeof entry.instructions === "string" &&
      typeof entry.isDefault === "boolean",
    );
  } catch {
    return [];
  }
}

export function saveDeliveryAddresses(addresses: readonly DeliveryAddress[]) {
  try {
    localStorage.setItem(addressKey, JSON.stringify(addresses));
    return true;
  } catch {
    return false;
  }
}
