/**
 * DIS1 — densify invent Soft L3 demote helper.
 * Product status keeps the human lead · Soft L3 / Pass / Continuity invent laundry → lab only.
 * ≠ Soft L3 Pass invent · ≠ remount invent · ≠ gaClaimable · ≠ MainShell.
 */

const INVENT_SEGMENT = /^(?:Soft L3(?: Fixed)? invent not claimed|Continuity invent(?: not claimed)?|.*\bPass not claimed|≠\s*.+)$/i;

export const isDensifyInventSoftL3Segment = (segment: string): boolean => (
  INVENT_SEGMENT.test(segment.trim())
);

export const hasDensifyInventSoftL3Laundry = (line: string): boolean => (
  /Soft L3(?: Fixed)? invent not claimed|Pass not claimed|Continuity invent|≠\s+/i.test(line)
);

/**
 * Split `·` / `•` status laundry into stranger product copy + optional lab soak string.
 */
export const splitDensifyInventSoftL3Status = (
  line: string,
): Readonly<{ product: string; lab: string | null }> => {
  const raw = line.trim();
  if (!raw) {
    return { product: "", lab: null };
  }
  if (!hasDensifyInventSoftL3Laundry(raw)) {
    return { product: raw, lab: null };
  }
  const parts = raw.split(/\s*[·•]\s*/).map((part) => part.trim()).filter(Boolean);
  const productParts = parts.filter((part) => !isDensifyInventSoftL3Segment(part));
  const product = (productParts.length > 0 ? productParts : [parts[0] ?? raw]).join(" · ");
  return { product, lab: raw };
};
