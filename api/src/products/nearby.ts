// "Nearby" means about 3 km in a straight line from the shopper's place.
export const NEARBY_KM = 3;

export type Point = { latitude: number; longitude: number };
export type Scope = 'nearby' | 'all';

// Straight-line distance over the Earth's surface (the haversine formula).
export function distanceKm(from: Point, to: Point): number {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const latGap = radians(to.latitude - from.latitude);
  const lngGap = radians(to.longitude - from.longitude);
  const a =
    Math.sin(latGap / 2) ** 2 +
    Math.cos(radians(from.latitude)) *
      Math.cos(radians(to.latitude)) *
      Math.sin(lngGap / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(a));
}

// Which products to show, and in what order. They arrive newest first.
//   scope 'nearby': only shops within NEARBY_KM.
//   scope 'all':    the widened search, farther shops included.
export function nearbyRule<T extends { distanceKm: number }>(
  items: T[],
  scope: Scope,
): T[] {
  // Sort by distance closest first; nearby scope filters to the radius.
  items.sort((a, b) => a.distanceKm - b.distanceKm);
  return scope === 'nearby'
    ? items.filter((item) => item.distanceKm <= NEARBY_KM)
    : items;
}
