/**
 * Remaster Settings preference toggle — donor SettingsToggle cue (desktop pill).
 * Semantic tokens · dual theme · ≠ MainShell dump · ≠ invent Pass.
 */

export type SettingsPreferenceToggleProps = Readonly<{
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  testId: string;
  ariaLabel: string;
  disabled?: boolean;
  id?: string;
}>;

export function SettingsPreferenceToggle(props: SettingsPreferenceToggleProps) {
  const disabled = props.disabled === true;
  return (
    <button
      type="button"
      id={props.id}
      role="switch"
      aria-checked={props.checked}
      aria-label={props.ariaLabel}
      data-testid={props.testId}
      data-state={props.checked ? "on" : "off"}
      disabled={disabled}
      className="settings-preference-toggle"
      onClick={() => {
        if (disabled) {
          return;
        }
        props.onCheckedChange(!props.checked);
      }}
    >
      <span className="settings-preference-toggle-track" aria-hidden="true" />
      <span className="settings-preference-toggle-thumb" aria-hidden="true">
        {props.checked ? (
          <svg viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
            <path
              d="M2.5 6.2 4.8 8.5 9.5 3.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <span className="settings-preference-toggle-dot" />
        )}
      </span>
    </button>
  );
}
