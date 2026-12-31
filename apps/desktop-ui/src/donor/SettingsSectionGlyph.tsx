/**
 * SVD1 — presentational Settings section glyph (props only).
 * ≠ lucide · ≠ @/app/features · ≠ MainShell dump.
 */

import type { ReactNode } from "react";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type { SettingsSectionId } from "../settings/settings-section-catalog";

export type SettingsSectionGlyphProps = Readonly<{
  sectionId: SettingsSectionId;
  className?: string;
}>;

const PATHS: Readonly<Record<SettingsSectionId, ReactNode>> = {
  identity: (
    <path
      d="M12 12a3.2 3.2 0 1 0-3.2-3.2A3.2 3.2 0 0 0 12 12Zm-7 7.2c0-3.1 2.9-5.2 7-5.2s7 2.1 7 5.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  ),
  /** PB8V1 — Appearance (palette cue from beta.7 settings-nav). */
  appearance: (
    <>
      <circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 4.8v14.4M7.2 7.2c2.4 2.1 7.2 2.1 9.6 0M7.2 16.8c2.4-2.1 7.2-2.1 9.6 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  ),
  notifications: (
    <>
      <path
        d="M7.2 16.5h9.6M9 16.5V10a3 3 0 0 1 6 0v6.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2 16.5a1.8 1.8 0 0 0 3.6 0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  ),
  privacy: (
    <path
      d="M12 4.5 18.5 7v4.2c0 4.1-2.7 7.3-6.5 8.8-3.8-1.5-6.5-4.7-6.5-8.8V7L12 4.5Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  security: (
    <>
      <rect
        x="6.5"
        y="10.5"
        width="11"
        height="8"
        rx="1.6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M9 10.5V8.2a3 3 0 0 1 6 0v2.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  ),
  "private-home": (
    <path
      d="M4.5 11.2 12 5l7.5 6.2V19a1 1 0 0 1-1 1h-4.2v-5.2H9.7V20H5.5a1 1 0 0 1-1-1v-7.8Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  protocols: (
    <>
      <circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4.5 12h3.2l1.6-4.2 2.2 8.4 1.8-6.2 1.4 3.5H19.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  /** Deep-link Protocols → Obscur-Nostr tab glyph. */
  nostr: (
    <>
      <circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M4.5 12h3.2l1.6-4.2 2.2 8.4 1.8-6.2 1.4 3.5H19.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  matrix: (
    <>
      <rect
        x="5"
        y="5"
        width="14"
        height="14"
        rx="2.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M9 9v6M15 9v6M9 12h6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  ),
  tor: (
    <>
      <circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" />
    </>
  ),
  network: (
    <path
      d="M4.5 16.5h3.2l2-8 2.6 12 2.4-9.5 1.8 5.5H19.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  calls: (
    <path
      d="M8.2 5.5h2.1l1.1 3.2-1.4 1.4a11 11 0 0 0 4.9 4.9l1.4-1.4 3.2 1.1v2.1a1.6 1.6 0 0 1-1.7 1.6A13.8 13.8 0 0 1 6.6 7.2a1.6 1.6 0 0 1 1.6-1.7Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="m15.2 15.2 3.3 3.3"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  ),
  data: (
    <path
      d="M6 7.5h12v3.2c0 1.8-2.7 3.3-6 3.3s-6-1.5-6-3.3V7.5Zm0 5.4v3.4c0 1.8 2.7 3.3 6 3.3s6-1.5 6-3.3v-3.4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  continuity: (
    <>
      <path
        d="M7.2 9.2A5.2 5.2 0 0 1 16.8 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M16.8 14.8A5.2 5.2 0 0 1 7.2 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M15.2 5.5 17 8l-2.6.7M8.8 18.5 7 16l2.6-.7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  /** P2.3 — Support (life-ring cue · ≠ lab soak). */
  support: (
    <>
      <circle cx="12" cy="12" r="7.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="2.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 4.8v2.2M12 17v2.2M4.8 12h2.2M17 12h2.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  ),
};

export function SettingsSectionGlyph(props: SettingsSectionGlyphProps) {
  return (
    <svg
      className={[props.className, "settings-section-glyph--pb8v1"].filter(Boolean).join(" ")}
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      data-testid={`settings-section-glyph-${props.sectionId}`}
      data-obscur-visual={`svd1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {PATHS[props.sectionId]}
    </svg>
  );
}
