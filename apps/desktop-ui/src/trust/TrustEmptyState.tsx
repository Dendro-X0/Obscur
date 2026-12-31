/**
 * PD5 / HFR3 / HFR15 / GA8b / HFR33 / PB8V1 — Trust empty / filter-empty stranger CTA.
 * Social empty · invent footer lab-soak · ≠ Soft L3 invent · ≠ Search rewrite.
 */

import { EmptyState } from "@dweb/ui-kit/empty-state";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import type { TrustScopeId } from "../human-first-remaster-hfr17";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type TrustEmptyStateProps = Readonly<{
  filterActive: boolean;
  onFocusAddPeer: () => void;
  addPeerAvailable: boolean;
  /** GA8b — blocked / invitations empty copy (default people). */
  scope?: TrustScopeId;
}>;

export function TrustEmptyState(props: TrustEmptyStateProps) {
  const scope = props.scope ?? "people";

  if (props.filterActive) {
    const filterCopy = scope === "blocked"
      ? "No blocked people match this filter."
      : scope === "invitations"
        ? "No invitations match this filter."
        : "No contacts match this filter.";
    return (
      <p className="muted" data-testid="trust-edges-filter-empty" data-scope={scope}>
        {filterCopy}
      </p>
    );
  }

  if (scope === "blocked") {
    return (
      <div
        className={cn(
          "trust-empty-state trust-empty-state--hfr33 trust-empty-state--centered trust-empty-state--pb8v1",
          "flex flex-col items-center rounded-[24px] border border-border/60 bg-card/55 p-6 backdrop-blur-xl",
        )}
        data-testid="trust-edges-empty"
        data-scope="blocked"
        data-obscur-visual={`ga8b hfr33 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <EmptyState
          type="contacts"
          title="No one blocked"
          description="Block someone by public key to keep them out of your trusted list on this device."
          className="trust-empty-illustration"
        />
        <p className="sr-only" data-testid="trust-empty-copy">
          No blocked people — block by public key on this device.
        </p>
        <p
          className="sr-only"
          data-testid="trust-empty-honesty"
          data-lab-soak-panel="true"
        >
          Soft L3 invent not claimed · block is device-local · ≠ Continuity invent.
        </p>
      </div>
    );
  }

  if (scope === "invitations") {
    return (
      <div
        className={cn(
          "trust-empty-state trust-empty-state--hfr33 trust-empty-state--centered trust-empty-state--pb8v1",
          "flex flex-col items-center rounded-[24px] border border-border/60 bg-card/55 p-6 backdrop-blur-xl",
        )}
        data-testid="trust-edges-empty"
        data-scope="invitations"
        data-obscur-visual={`hfr15 hfr33 iiwc ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <EmptyState
          type="contacts"
          title="No invitations"
          description="When someone asks to connect, their invite lands here for Accept, Block, or Ignore — with a fingerprint to verify."
          className="trust-empty-illustration"
        />
        <p className="sr-only" data-testid="trust-empty-copy">
          No invitations yet · consent inbox empty.
        </p>
        <div className="flex justify-center pb-3">
          <Button
            type="button"
            size="sm"
            className="rounded-full"
            disabled={!props.addPeerAvailable}
            data-testid="trust-empty-add-cta"
            onClick={props.onFocusAddPeer}
          >
            Add contact
          </Button>
        </div>
        <p
          className="sr-only"
          data-testid="trust-empty-honesty"
          data-lab-soak-panel="true"
        >
          Soft L3 invent not claimed · auto-accept not claimed · Continuity invent not claimed.
        </p>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "trust-empty-state trust-empty-state--hfr33 trust-empty-state--centered trust-empty-state--pb8v1",
        "flex flex-col items-center rounded-[24px] border border-border/60 bg-card/55 p-6 backdrop-blur-xl",
      )}
      data-testid="trust-edges-empty"
      data-scope="people"
      data-obscur-visual={`hfr15 hfr33 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <EmptyState
        type="contacts"
        title="Find people on Search"
        description="Paste an OBSCUR friend code or Share Me card there — names aren’t a global directory. Invite is mutual; Save stays on this device only."
        className="trust-empty-illustration"
      />
      <p className="sr-only" data-testid="trust-empty-copy">
        Find people on Search — friend code or Share Me · not a global name directory.
      </p>
      <div className="flex justify-center pb-3">
        <Button
          type="button"
          size="sm"
          className="rounded-full"
          disabled={!props.addPeerAvailable}
          data-testid="trust-empty-add-cta"
          onClick={props.onFocusAddPeer}
        >
          Find people
        </Button>
      </div>
      <p
        className="sr-only"
        data-testid="trust-empty-honesty"
        data-lab-soak-panel="true"
      >
        Soft L3 invent not claimed · Continuity invent not claimed · ≠ Tor Verified · ≠ invent contacts directory.
      </p>
    </div>
  );
}
