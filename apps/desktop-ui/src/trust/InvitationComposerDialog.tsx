/**
 * PFW1 / pb8v1 — invitation composer dialog (Trust ports).
 * Surface carries donor densify stamp · ≠ Soft L3 invent · ≠ delivery quorum Pass · ≠ features import · ≠ Search rewrite.
 */

import { useEffect, useState } from "react";
import { InvitationComposerSurface } from "../donor/InvitationComposerSurface";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { DEFAULT_INVITATION_INTRO } from "../product-faces-wave1";
import { formatInviteOutcomeStatus } from "./format-invite-outcome-status";
import { shortPeerLabel, type TrustInviteResult, type TrustPorts } from "./ports";

/** Wave 12 host stamp · InvitationComposerSurface already stamps overlay/panel. */
export const INVITATION_COMPOSER_DIALOG_PB8V1 = PRE_BETA8_VISUAL_PORT_STAMP;

export type InvitationComposerDialogProps = Readonly<{
  open: boolean;
  ports: TrustPorts;
  recipientName: string;
  recipientPubkey: string;
  resolvedVia?: string;
  defaultIntro?: string;
  onClose: () => void;
  /** Status line + optional invite result (plaintext for local ingest · ≠ Soft L3 delivery Pass). */
  onSent?: (status: string, result?: TrustInviteResult) => void;
}>;

export function InvitationComposerDialog(props: InvitationComposerDialogProps) {
  const [busy, setBusy] = useState(false);
  const [intro, setIntro] = useState(props.defaultIntro ?? DEFAULT_INVITATION_INTRO);
  const [howTheyKnowYou, setHowTheyKnowYou] = useState("");
  const [sharedPhrase, setSharedPhrase] = useState("");

  useEffect(() => {
    if (!props.open) {
      return;
    }
    setIntro(props.defaultIntro ?? DEFAULT_INVITATION_INTRO);
    setHowTheyKnowYou("");
    setSharedPhrase("");
  }, [props.open, props.defaultIntro, props.recipientPubkey]);

  const onSubmit = () => {
    const peer = props.recipientPubkey.trim();
    if (peer.length < 8) {
      return;
    }
    setBusy(true);
    void (async () => {
      try {
        const result = await props.ports.sendTrustRequest(peer);
        const who = props.recipientName || shortPeerLabel(peer);
        const note = [intro.trim(), howTheyKnowYou.trim(), sharedPhrase.trim()]
          .filter(Boolean)
          .join(" · ");
        props.onSent?.(
          formatInviteOutcomeStatus(result.deliveryStatus, who)
          + (note ? ` · note kept locally` : ""),
          result,
        );
      } catch (error) {
        props.onSent?.(
          error instanceof Error ? error.message : "Invitation failed",
        );
      } finally {
        setBusy(false);
      }
    })();
  };

  return (
    <InvitationComposerSurface
      open={props.open}
      busy={busy}
      recipientName={props.recipientName}
      recipientPubkey={props.recipientPubkey}
      resolvedVia={props.resolvedVia}
      intro={intro}
      onIntroChange={setIntro}
      howTheyKnowYou={howTheyKnowYou}
      onHowTheyKnowYouChange={setHowTheyKnowYou}
      sharedPhrase={sharedPhrase}
      onSharedPhraseChange={setSharedPhrase}
      onClose={props.onClose}
      onSubmit={onSubmit}
    />
  );
}
