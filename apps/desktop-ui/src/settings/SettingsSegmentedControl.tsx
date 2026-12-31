/**
 * HFR23 / PB8V1 — segmented control (theme · Tor Basic/Advanced).
 * Uses --primary selected fill · ≠ browser-default blue radios · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR23_STAMP } from "../human-first-remaster-hfr23";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type SettingsSegmentOption = Readonly<{
  value: string;
  label: string;
  testId: string;
}>;

export type SettingsSegmentedControlProps = Readonly<{
  options: ReadonlyArray<SettingsSegmentOption>;
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  testId?: string;
}>;

export function SettingsSegmentedControl(props: SettingsSegmentedControlProps) {
  return (
    <div
      className={cn(
        "settings-segmented settings-segmented--pb8v1",
        "inline-flex rounded-xl bg-black/[0.03] p-1 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/5",
      )}
      role="radiogroup"
      aria-label={props.ariaLabel}
      data-testid={props.testId ?? "settings-segmented"}
      data-obscur-visual={`${HUMAN_FIRST_HFR23_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {props.options.map((option) => {
        const selected = option.value === props.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={selected}
            data-active={selected ? "true" : "false"}
            data-testid={option.testId}
            className={cn(
              "settings-segmented-item rounded-lg px-3 py-1.5 text-[11px] font-bold transition-all",
              selected
                ? "bg-white text-zinc-900 shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:text-white dark:ring-white/5"
                : "text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300",
            )}
            onClick={() => props.onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
