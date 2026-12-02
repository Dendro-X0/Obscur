/**
 * U10 — presentational failed-send retry control.
 * Props only · ≠ Soft L3 invent · ≠ delivered invent · ≠ Tor Verified.
 */

export type FailedSendRetrySurfaceProps = Readonly<{
  label: string;
  onRetry: () => void;
  disabled?: boolean;
  busy?: boolean;
}>;

export function FailedSendRetrySurface(props: FailedSendRetrySurfaceProps) {
  const label = props.label.trim();
  if (!label) {
    return null;
  }
  const busy = props.busy === true;
  return (
    <button
      type="button"
      className="pt-failed-send-retry failed-send-retry-surface text-[10px] font-medium text-zinc-500 underline-offset-2 hover:underline dark:text-zinc-400"
      data-testid="failed-send-retry"
      data-u10-donor="true"
      data-busy={busy ? "true" : "false"}
      disabled={props.disabled === true || busy}
      aria-label={busy ? "Retrying…" : label}
      onClick={() => {
        props.onRetry();
      }}
    >
      {busy ? "Retrying…" : label}
    </button>
  );
}
