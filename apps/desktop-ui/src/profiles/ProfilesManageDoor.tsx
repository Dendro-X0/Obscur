/**
 * PD1 relocate — Advanced Profile Management as a dedicated stage page.
 * Opened from TitleBar Profile menu · ≠ Settings Identity nest · ≠ multi-profile Pass invent.
 */

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { ProfilesManagePanel } from "./ProfilesManagePanel";
import type { ProfilesStorePorts } from "./profiles-store-ports";

export type ProfilesManageDoorProps = Readonly<{
  activeProfileId: string;
  ports: ProfilesStorePorts;
  open: boolean;
  onClose: () => void;
}>;

export function ProfilesManageDoor(props: ProfilesManageDoorProps) {
  useEffect(() => {
    if (!props.open) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        props.onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [props.open, props.onClose]);

  if (!props.open) {
    return null;
  }

  const overlay = (
    <div
      className={`profiles-picker-overlay profiles-picker-overlay--seamless profiles-manage-overlay profiles-manage-overlay--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="profiles-manage-door"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      role="dialog"
      aria-modal="true"
      aria-labelledby="profiles-manage-door-title"
    >
      <div
        className={`profiles-picker-overlay-panel profiles-manage-overlay-panel profiles-manage-overlay-panel--${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
        <header className="profiles-manage-door-header" data-testid="profiles-manage-door-header">
          <div className="profiles-manage-door-heading">
            <p className="profiles-picker-eyebrow" data-testid="profiles-manage-door-eyebrow">
              Profile
            </p>
            <h2 id="profiles-manage-door-title" data-testid="profiles-manage-door-title">
              Advanced Profile Management
            </h2>
            <p className="muted profiles-manage-door-lede" data-testid="profiles-manage-door-lede">
              Create, rename, remove, or open another hard-profile window on this device.
            </p>
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="profiles-manage-door-close"
            data-testid="profiles-manage-door-close"
            onClick={props.onClose}
          >
            Close
          </Button>
        </header>

        <ProfilesManagePanel
          activeProfileId={props.activeProfileId}
          ports={props.ports}
        />

        <div className="profiles-picker-dismiss-row">
          <Button
            type="button"
            variant="outline"
            className="profiles-picker-dismiss"
            data-testid="profiles-manage-door-dismiss"
            onClick={props.onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") {
    return overlay;
  }
  return createPortal(overlay, document.body);
}
