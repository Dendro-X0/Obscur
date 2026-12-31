/**
 * U6 — presentational scroll geometry: near bottom of a thread scroller.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ push invent.
 */

export type NearThreadBottomParams = Readonly<{
  scrollTop: number;
  clientHeight: number;
  scrollHeight: number;
  /** Distance from bottom counted as "near" (px). Default 64. */
  thresholdPx?: number;
}>;

export const isNearThreadBottom = (params: NearThreadBottomParams): boolean => {
  const threshold = params.thresholdPx ?? 64;
  const distance = params.scrollHeight - (params.scrollTop + params.clientHeight);
  return distance <= threshold;
};
