/** A driving route along real roads, as returned by /api/route */
export interface RoadRoute {
  /** [lat, lng] pairs along the road */
  coords: [number, number][];
  km: number;
  hours: number;
  legs: { km: number; hours: number }[];
}
