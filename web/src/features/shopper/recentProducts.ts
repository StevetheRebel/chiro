import { findProduct } from "./products";

const historyKey = "chiro:recent-products:v1";
const historyLimit = 12;

function readViewedIds(): string[] {
  try {
    const stored: unknown = JSON.parse(
      localStorage.getItem(historyKey) ?? "[]",
    );
    if (!Array.isArray(stored)) return [];
    const ids = stored.filter((id): id is string => typeof id === "string");
    return [...new Set(ids)].slice(0, historyLimit);
  } catch {
    return [];
  }
}

export function recordProductView(id: string) {
  try {
    const next = [
      id,
      ...readViewedIds().filter((seenId) => seenId !== id),
    ].slice(0, historyLimit);
    localStorage.setItem(historyKey, JSON.stringify(next));
  } catch {
    // Browsing remains available when the browser disables storage.
  }
}

export function getRecentProducts(limit = historyLimit) {
  return readViewedIds()
    .flatMap((id) => {
      const product = findProduct(id);
      return product ? [product] : [];
    })
    .slice(0, limit);
}
