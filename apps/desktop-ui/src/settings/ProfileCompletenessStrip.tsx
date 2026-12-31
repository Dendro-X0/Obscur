/**
 * SPDE1 — presentational completeness strip (donor cue).
 * Props-only · no profile hooks · ≠ NIP-05 · ≠ invent Pass.
 */

import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SETTINGS_PROFILE_DONOR_EXTRACT_SPDE1_STAMP } from "./settings-profile-donor-extract-spde1";

export type ProfileCompletenessStripItem = Readonly<{
  id: string;
  label: string;
  complete: boolean;
}>;

export type ProfileCompletenessStripProps = Readonly<{
  items: ReadonlyArray<ProfileCompletenessStripItem>;
  className?: string;
}>;

export function ProfileCompletenessStrip(props: ProfileCompletenessStripProps) {
  const total = props.items.length;
  const completed = props.items.filter((item) => item.complete).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  const className = [
    "profile-completeness-strip",
    `profile-completeness-strip--${PRE_BETA8_VISUAL_PORT_STAMP}`,
    props.className,
  ].filter(Boolean).join(" ");

  return (
    <div
      className={className}
      data-testid="profile-completeness-strip"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${SETTINGS_PROFILE_DONOR_EXTRACT_SPDE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      aria-label={`Profile completeness ${completed} of ${total}`}
    >
      <div className="profile-completeness-strip-head">
        <p className="profile-completeness-strip-title">Profile completeness</p>
        <p
          className="profile-completeness-strip-count"
          data-testid="profile-completeness-strip-count"
        >
          {completed}/{total}
        </p>
      </div>
      <div className="profile-completeness-strip-track" aria-hidden="true">
        <span
          className="profile-completeness-strip-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <ul className="profile-completeness-strip-chips" role="list">
        {props.items.map((item) => (
          <li
            key={item.id}
            className="profile-completeness-strip-chip"
            data-complete={item.complete ? "true" : "false"}
            data-testid={`profile-completeness-chip-${item.id}`}
          >
            <span className="profile-completeness-strip-mark" aria-hidden="true">
              {item.complete ? "✓" : "○"}
            </span>
            <span className="profile-completeness-strip-label">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
