/**
 * HFR9 / PB8V1 — presentational shell nav glyph (icon rail).
 * Props only · ≠ MainShell dump · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import type { ReactNode } from "react";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ShellNavIconId =
  | "chats"
  | "network"
  | "search"
  | "files"
  | "home"
  | "settings"
  | "continuity";

const PATHS: Readonly<Record<ShellNavIconId, ReactNode>> = {
  chats: (
    <path
      d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7A2.5 2.5 0 0 1 17.5 16H10l-4 3.2V16H6.5A2.5 2.5 0 0 1 4 13.5v-7Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  network: (
    <path
      d="M12 12a3.2 3.2 0 1 0-3.2-3.2A3.2 3.2 0 0 0 12 12Zm-7 7.2c0-3.1 2.9-5.2 7-5.2s7 2.1 7 5.2"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="5.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M14.8 14.8 19 19"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </>
  ),
  files: (
    <path
      d="M8 4.5h5.2L17 8.3V19a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19V6A1.5 1.5 0 0 1 8.5 4.5H8Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  home: (
    <path
      d="M4.5 11.2 12 5l7.5 6.2V19a1 1 0 0 1-1 1h-4.2v-5.2H9.7V20H5.5a1 1 0 0 1-1-1v-7.8Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
    />
  ),
  settings: (
    <path
      d="M12 8.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 0 1 0-7.6Zm0-4.4.7 2.1 2.2-.5 1.4 1.7-1.6 1.5.9 2-2.2.6L13 15.8l-1 2.1-1-2.1-.7-2.1-2.2-.6.9-2-1.6-1.5 1.4-1.7 2.2.5.7-2.1Z"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  ),
  continuity: (
    <path
      d="M7.2 8.2A5.8 5.8 0 0 1 18 10.4M16.8 15.8A5.8 5.8 0 0 1 6 13.6M18 7.2v3.4h-3.4M6 16.8v-3.4h3.4"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
};

export type ShellNavIconProps = Readonly<{
  id: ShellNavIconId;
}>;

export function ShellNavIcon(props: ShellNavIconProps) {
  return (
    <svg
      className="shell-nav-icon shell-nav-icon--pb8v1"
      viewBox="0 0 24 24"
      width="18"
      height="18"
      aria-hidden="true"
      data-testid={`shell-nav-icon-${props.id}`}
      data-obscur-visual={`hfr9 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      {PATHS[props.id]}
    </svg>
  );
}
