/**
 * AS4b / Phase N2 — Continuity face for Plane A account-state carrier.
 * Named remote sync Pass (claimable) · ≠ Continuity Pass · ≠ Soft L3 · relays ≠ chat.
 */

import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import {
  ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE,
  ACCOUNT_SPINE_SYNC_AS4_HONESTY_LINE,
  ACCOUNT_SPINE_SYNC_AS4_STAMP,
} from "../account-spine-sync-as4";
import {
  AS4B_CONFLICT_POLICY_CLAIMABLE,
  AS4B_CONFLICT_POLICY_ID,
} from "../account-sync/as4b-conflict-policy";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";

export type ContinuityAccountSyncCardProps = Readonly<{
  busy: boolean;
  honesty: string;
  strangerFace?: boolean;
  onPublish: () => void;
  onRestore: () => void;
}>;

export function ContinuityAccountSyncCard(props: ContinuityAccountSyncCardProps) {
  const claimable = ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE === true;
  const showActions = claimable || props.strangerFace !== true;

  return (
    <section
      className={cn(
        "continuity-account-sync-card continuity-account-sync-card--pb8v1",
        "rounded-[24px] border border-border/55 bg-card/55 p-4 backdrop-blur-xl",
      )}
      data-testid="continuity-account-sync-card"
      data-as4={ACCOUNT_SPINE_SYNC_AS4_STAMP}
      data-as4-live="true"
      data-as4b-conflict-policy={AS4B_CONFLICT_POLICY_ID}
      data-claimable={claimable || AS4B_CONFLICT_POLICY_CLAIMABLE ? "true" : "false"}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <header className="continuity-account-sync-header">
        <h3 data-testid="continuity-account-sync-title">
          {props.strangerFace === true ? "Account sync" : "Account sync (lab)"}
        </h3>
        <p className="muted" data-testid="continuity-account-sync-lede">
          {claimable
            ? (props.strangerFace === true
              ? ACCOUNT_SPINE_SYNC_AS4_HONESTY_LINE
              : "Plane A account-state carrier · remote sync Pass named · LWW/CRM-union · relays ≠ chat · Continuity/Soft L3 invent false.")
            : (props.strangerFace === true
              ? "Live remote account sync is not offered. Move a sealed snapshot yourself (Backup above) — keys stay user-held."
              : "Plane A account-state carrier · live remote sync not offered as product · LWW/CRM-union · relays ≠ chat · claimable false.")}
        </p>
      </header>
      <p className="sr-only" data-testid="continuity-account-sync-honesty">
        {props.honesty}
      </p>
      {props.strangerFace !== true ? (
        <p
          className="sr-only"
          data-lab-soak-panel="true"
          data-testid="continuity-account-sync-honesty-lab"
        >
          {props.honesty}
          {claimable
            ? " · claimable true · remote sync Pass named · Continuity/Soft L3 invent false"
            : " · claimable false · remote sync Pass invent false · not offered as default"}
        </p>
      ) : !claimable ? (
        <p
          className="muted text-xs"
          data-testid="continuity-account-sync-not-offered"
        >
          Not offered · use sealed snapshot export/import
        </p>
      ) : (
        <p
          className="muted text-xs"
          data-testid="continuity-account-sync-offered"
        >
          Publish or restore sealed account state · not chat · not Continuity Pass
        </p>
      )}
      {showActions ? (
      <div className="continuity-actions">
        <Button
          type="button"
          disabled={props.busy}
          data-testid="continuity-account-sync-publish"
          onClick={props.onPublish}
        >
          Publish account state
        </Button>
        <Button
          type="button"
          variant="outline"
          disabled={props.busy}
          data-testid="continuity-account-sync-restore"
          onClick={props.onRestore}
        >
          Restore account state
        </Button>
      </div>
      ) : null}
    </section>
  );
}
