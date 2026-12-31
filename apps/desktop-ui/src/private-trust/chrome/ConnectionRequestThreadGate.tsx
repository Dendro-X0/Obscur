/**
 * Non-contact thread gate — Accept before full contact messaging.
 * Pending ≠ spam · Soft L3 invent not claimed · ≠ invent contacts from DMs.
 */

import { Button } from "@dweb/ui-kit/button";

export type ConnectionRequestThreadGateProps = Readonly<{
  peerLabel: string;
  busy?: boolean;
  onAccept: () => void;
  onBlock?: () => void;
  onOpenProfile?: () => void;
}>;

export function ConnectionRequestThreadGate(props: ConnectionRequestThreadGateProps) {
  const busy = props.busy === true;
  return (
    <div
      className="pt-connection-request-gate"
      data-testid="connection-request-thread-gate"
      data-obscur-visual="jit1"
      role="region"
      aria-label="Connection request"
    >
      <p className="pt-connection-request-gate-title" data-testid="connection-request-gate-title">
        Connection request
      </p>
      <p className="muted pt-connection-request-gate-body" data-testid="connection-request-gate-body">
        {props.peerLabel} is not a contact yet. Accept to open messaging in Chats —
        decline moves them to Junk. Non-contact DMs stay out of your contact list.
      </p>
      <div className="pt-connection-request-gate-actions" data-testid="connection-request-gate-actions">
        <Button
          type="button"
          className="bg-gradient-primary"
          disabled={busy}
          data-testid="connection-request-gate-accept"
          onClick={props.onAccept}
        >
          Accept
        </Button>
        {props.onOpenProfile ? (
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            data-testid="connection-request-gate-profile"
            onClick={props.onOpenProfile}
          >
            Profile
          </Button>
        ) : null}
        {props.onBlock ? (
          <Button
            type="button"
            variant="outline"
            disabled={busy}
            data-testid="connection-request-gate-block"
            onClick={props.onBlock}
          >
            Block
          </Button>
        ) : null}
      </div>
    </div>
  );
}
