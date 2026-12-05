import { distanceKm, nearbyRule } from './nearby';

describe('nearby rule', () => {
  // Newest first, as the database sends them.
  const items = () => [
    { id: 4, distanceKm: 4 },
    { id: 3, distanceKm: 3 },
    { id: 2, distanceKm: 1 },
    { id: 1, distanceKm: 1 },
  ];
  const ids = (list: { id: number }[]) => list.map((item) => item.id);

  it('keeps up to 3 km, closest first, newest first on a tie', () => {
    expect(ids(nearbyRule(items(), 'nearby'))).toEqual([2, 1, 3]);
  });

  it('keeps farther shops when widened', () => {
    expect(ids(nearbyRule(items(), 'all'))).toEqual([2, 1, 3, 4]);
  });

  // One degree of latitude is about 111 km.
  it('measures straight-line distance in km', () => {
    const km = distanceKm(
      { latitude: 0, longitude: 36 },
      { latitude: 1, longitude: 36 },
    );
    expect(km).toBeCloseTo(111.19, 1);
  });
});
