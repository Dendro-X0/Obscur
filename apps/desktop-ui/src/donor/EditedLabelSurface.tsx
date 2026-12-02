/**
 * U10 — presentational edited-message indicator.
 * Props only · ≠ Soft L3 invent · ≠ edit sync Pass · ≠ Tor Verified.
 */

export type EditedLabelSurfaceProps = Readonly<{
  label: string;
}>;

export function EditedLabelSurface(props: EditedLabelSurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  return (
    <span
      className="pt-edited-label edited-label-surface muted"
      data-testid="edited-label"
      data-u10-donor="true"
      aria-label={label}
    >
      {label}
    </span>
  );
}
