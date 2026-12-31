/**
 * Product Faces Wave 1 — Chrome-like profiles picker chrome.
 * Props only · ≠ Soft L3 invent · ≠ features-path import · ≠ shell dump.
 */

import type { ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@dweb/ui-kit/avatar";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@dweb/ui-kit/dropdown-menu";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { PRODUCT_FACES_WAVE1_STAMP } from "../product-faces-wave1";

export type ProfilesPickerCard = Readonly<{
  profileId: string;
  label: string;
  isActive: boolean;
  subtitle?: string;
  /** Local Settings avatar data URL · empty → initials fallback. */
  avatarUrl?: string;
}>;

export type ProfilesPickerSurfaceProps = Readonly<{
  cards: ReadonlyArray<ProfilesPickerCard>;
  onOpenCard: (profileId: string) => void;
  onUseInThisWindow: (profileId: string) => void;
  onRemove: (profileId: string) => void;
  onAdd: () => void;
  onAdvanced: () => void;
  showOnStartup: boolean;
  onShowOnStartupChange: (value: boolean) => void;
  busy?: boolean;
  status?: ReactNode;
  className?: string;
}>;

const initials = (label: string, profileId: string): string => {
  const name = label.trim();
  if (name.length > 0) {
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0]!.slice(0, 1)}${parts[1]!.slice(0, 1)}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }
  return (profileId.trim() || "?").slice(0, 2).toUpperCase();
};

export function ProfilesPickerSurface(props: ProfilesPickerSurfaceProps) {
  return (
    <div
      className={cn("profiles-picker-surface profiles-picker-surface--pb8v1", props.className)}
      data-testid="profiles-picker"
      data-product-faces={PRODUCT_FACES_WAVE1_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <header className="profiles-picker-header" data-testid="profiles-picker-header">
        <p className="profiles-picker-eyebrow" data-testid="profiles-picker-eyebrow">
          Profiles
        </p>
        <h2 data-testid="profiles-picker-title">Who's using Obscur?</h2>
        <p className="muted profiles-picker-lede" data-testid="profiles-picker-lede">
          Each profile is an isolated desktop window. Open any account side-by-side —
          windows do not depend on one another.
        </p>
      </header>

      <div className="profiles-picker-grid" data-testid="profiles-picker-grid">
        {props.cards.map((card) => (
          <article
            key={card.profileId}
            className={cn(
              "profiles-picker-card",
              card.isActive && "profiles-picker-card--active",
            )}
            data-testid="profiles-picker-card"
            data-profile-id={card.profileId}
            data-active={card.isActive ? "true" : "false"}
          >
            <div className="profiles-picker-card-top">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    className="profiles-picker-card-menu"
                    disabled={props.busy}
                    data-testid="profiles-picker-card-menu"
                    aria-label={`Actions for ${card.label}`}
                  >
                    ⋯
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  align="end"
                  className="profiles-picker-card-menu-content z-[13060]"
                >
                  <DropdownMenuItem
                    data-testid="profiles-picker-use-here"
                    disabled={card.isActive || props.busy}
                    onSelect={() => props.onUseInThisWindow(card.profileId)}
                  >
                    Use in this window
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    data-testid="profiles-picker-remove"
                    disabled={card.isActive || card.profileId === "default" || props.busy}
                    className="text-red-600 focus:text-red-600"
                    onSelect={() => props.onRemove(card.profileId)}
                  >
                    Delete local profile
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <button
              type="button"
              className="profiles-picker-card-body"
              data-testid="profiles-picker-card-open"
              disabled={props.busy}
              onClick={() => props.onOpenCard(card.profileId)}
            >
              <Avatar className="profiles-picker-avatar">
                {(card.avatarUrl ?? "").trim() ? (
                  <AvatarImage
                    src={(card.avatarUrl ?? "").trim()}
                    alt=""
                    data-testid="profiles-picker-card-avatar-image"
                  />
                ) : null}
                <AvatarFallback data-testid="profiles-picker-card-avatar-fallback">
                  {initials(card.label, card.profileId)}
                </AvatarFallback>
              </Avatar>
              <strong data-testid="profiles-picker-card-label">{card.label}</strong>
              <span
                className={cn(
                  "profiles-picker-card-sub",
                  card.isActive ? "profiles-picker-card-sub--active" : "muted",
                )}
                data-testid="profiles-picker-card-sub"
              >
                {card.isActive
                  ? "This window"
                  : (card.subtitle ?? "Sign in here")}
              </span>
            </button>
          </article>
        ))}

        <button
          type="button"
          className="profiles-picker-card profiles-picker-card--add"
          data-testid="profiles-picker-add"
          disabled={props.busy}
          onClick={props.onAdd}
        >
          <div className="profiles-picker-card-top profiles-picker-card-top--add" aria-hidden="true">
            <span className="profiles-picker-add-label">Add</span>
          </div>
          <span className="profiles-picker-card-body profiles-picker-card-body--add">
            <span className="profiles-picker-add-plus" aria-hidden="true">+</span>
            <strong>New profile</strong>
            <span className="muted profiles-picker-card-sub">Create another window</span>
          </span>
        </button>
      </div>

      <div className="profiles-picker-footer" data-testid="profiles-picker-footer">
        <Button
          type="button"
          variant="outline"
          className="profiles-picker-advanced"
          data-testid="profiles-picker-advanced"
          disabled={props.busy}
          onClick={props.onAdvanced}
        >
          Advanced profile management
        </Button>
        <label
          className="profiles-picker-startup"
          data-testid="profiles-picker-startup"
        >
          <input
            type="checkbox"
            checked={props.showOnStartup}
            disabled={props.busy}
            data-testid="profiles-picker-startup-checkbox"
            onChange={(event) => props.onShowOnStartupChange(event.target.checked)}
          />
          <span>Show on startup</span>
        </label>
      </div>

      {props.status ? (
        <div className="profiles-picker-status-slot" data-testid="profiles-picker-status-slot">
          {props.status}
        </div>
      ) : null}
    </div>
  );
}
