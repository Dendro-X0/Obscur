/**
 * U3 / PB8V1 — presentational thread column (header · scroll · composer).
 * Props/slots only · no domain owners · ≠ Soft L3 invent · ≠ Tor Verified · ≠ Search.
 * Flat children mode when header/composer omitted (remaster wire without re-slot).
 */

import type { ReactNode } from "react";
import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ThreadColumnFrameProps = Readonly<{
  header?: ReactNode;
  children: ReactNode;
  composer?: ReactNode;
  narrow?: boolean;
  className?: string;
}>;

export function ThreadColumnFrame(props: ThreadColumnFrameProps) {
  const slotted = props.header != null || props.composer != null;
  const frameClass = cn(
    "thread-column-frame thread-column-frame--pb8v1",
    props.narrow ? "pt-thread pt-thread-narrow" : "pt-thread",
    props.className,
  );
  const frameAttrs = {
    className: frameClass,
    "data-testid": "thread-column-frame",
    "data-obscur-visual": `v3 ${PRE_BETA8_VISUAL_PORT_STAMP}`,
    "data-pb8v1": PRE_BETA8_VISUAL_PORT_STAMP,
    "data-narrow-thread": props.narrow ? "true" : "false",
    "data-u3-donor": "true",
    "data-slotted": slotted ? "true" : "false",
  } as const;

  if (!slotted) {
    return <div {...frameAttrs}>{props.children}</div>;
  }

  return (
    <div {...frameAttrs}>
      {props.header ? (
        <div className="thread-column-header" data-testid="thread-column-header">
          {props.header}
        </div>
      ) : null}
      <div className="thread-column-scroll" data-testid="thread-column-scroll">
        {props.children}
      </div>
      {props.composer ? (
        <div className="thread-column-composer" data-testid="thread-column-composer">
          {props.composer}
        </div>
      ) : null}
    </div>
  );
}
