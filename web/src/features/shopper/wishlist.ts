import { useCallback, useSyncExternalStore } from "react";
import { getSessionUserId, useSession } from "@/features/auth/session";

const prefix = "chiro.wishlist.v1.";
const empty: readonly string[] = [];
const snapshots = new Map<string, readonly string[]>();
const listeners = new Set<() => void>();
export type WishlistKind = "product" | "service";
const storageKey = (userId?: number, kind: WishlistKind = "product") =>
  prefix +
  (kind === "service" ? "services." : "") +
  (userId === undefined ? "guest" : "user." + userId);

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

export function useWishlist(kind: WishlistKind = "product") {
  const session = useSession();
  const key = storageKey(session?.user.id, kind);
  const getSnapshot = useCallback(() => snapshot(key), [key]);
  return useSyncExternalStore(subscribe, getSnapshot, () => empty);
}

export function useWishlistCount() {
  return useWishlist().length + useWishlist("service").length;
}

function save(ids: readonly string[], message: string, kind: WishlistKind) {
  const key = storageKey(getSessionUserId(), kind);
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

export function removeWishlistItem(
  itemId: string,
  kind: WishlistKind = "product",
) {
  const ids = snapshot(storageKey(getSessionUserId(), kind));
  if (ids.includes(itemId))
    save(
      ids.filter((id) => id !== itemId),
      (kind === "service" ? "Service" : "Product") + " removed from wishlist",
      kind,
    );
}

export function toggleWishlistItem(
  itemId: string,
  kind: WishlistKind = "product",
) {
  const ids = snapshot(storageKey(getSessionUserId(), kind));
  if (ids.includes(itemId)) removeWishlistItem(itemId, kind);
  else
    save(
      [itemId, ...ids],
      (kind === "service" ? "Service" : "Product") + " saved to wishlist",
      kind,
    );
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
