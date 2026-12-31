/**
 * PD5 / HFR3 / HFR33 / PB8V1 — stranger Trust door product header.
 * Human copy · messages never invent contacts · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { cn } from "@dweb/ui-kit/cn";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type TrustProductHeaderProps = Readonly<{
  title?: string;
  honesty?: string;
}>;

const DEFAULT_HONESTY =
  "People you explicitly trust. Messages never invent contacts.";

export function TrustProductHeader(props: TrustProductHeaderProps) {
  const title = props.title ?? "Trust";
  const honesty = props.honesty ?? DEFAULT_HONESTY;
  return (
    <header
      className={cn("trust-product-header trust-product-header--pb8v1", "mb-2")}
      data-testid="trust-product-header"
      data-obscur-visual={`hfr3 hfr33 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <h2
        className="text-2xl font-bold tracking-tight"
        data-testid="trust-product-header-title"
      >
        {title}
      </h2>
      <p
        className="muted mt-1 max-w-xl text-sm text-muted-foreground"
        data-testid="trust-product-header-honesty"
      >
        {honesty}
      </p>
    </header>
  );
}
