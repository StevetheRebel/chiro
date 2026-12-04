import { useCallback, useSyncExternalStore } from "react";
import { getSessionUserId, useSession } from "@/features/auth/session";

const prefix = "chiro.wishlist.v1.";
const empty: readonly string[] = [];
const snapshots = new Map<string, readonly string[]>();
const listeners = new Set<() => void>();
const storageKey = (userId?: number) =>
  prefix + (userId === undefined ? "guest" : "user." + userId);

function snapshot(key: string): readonly string[] {
  const cached = snapshots.get(key);
  if (cached) return cached;
  let ids = empty;
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    if (Array.isArray(raw))
      ids = [
        ...new Set(
          raw.filter(
            (id): id is string => typeof id === "string" && id.length > 0,
          ),
        ),
      ];
  } catch {
    /* Keep browsing available when storage is unavailable or corrupt. */
  }
  snapshots.set(key, ids);
  return ids;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useWishlist() {
  const session = useSession();
  const key = storageKey(session?.user.id);
  const getSnapshot = useCallback(() => snapshot(key), [key]);
  return useSyncExternalStore(subscribe, getSnapshot, () => empty);
}

function save(ids: readonly string[], message: string) {
  const key = storageKey(getSessionUserId());
  let persisted = true;
  try {
    localStorage.setItem(key, JSON.stringify(ids));
  } catch {
    persisted = false;
  }
  snapshots.set(key, ids);
  listeners.forEach((listener) => listener());
  window.dispatchEvent(
    new CustomEvent("chiro:shopper-notification", {
      detail: persisted
        ? message
        : message + ". Changes are saved for this visit only.",
    }),
  );
}

export function removeWishlistItem(productId: string) {
  const ids = snapshot(storageKey(getSessionUserId()));
  if (ids.includes(productId))
    save(
      ids.filter((id) => id !== productId),
      "Product removed from wishlist",
    );
}

export function toggleWishlistItem(productId: string) {
  const ids = snapshot(storageKey(getSessionUserId()));
  if (ids.includes(productId)) removeWishlistItem(productId);
  else save([productId, ...ids], "Product saved to wishlist");
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === null || event.key.startsWith(prefix)) {
      if (event.key === null) snapshots.clear();
      else snapshots.delete(event.key);
      listeners.forEach((listener) => listener());
    }
  });
}
