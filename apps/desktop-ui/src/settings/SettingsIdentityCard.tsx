/**
 * HFR16 / HFR30 / SIR1 / SPDE1 / SIP1 — Settings Identity product card.
 * Donor Profile visual density · local avatar · dirty-aware Save.
 * ≠ domain dump · ≠ NIP-96 upload Pass · ≠ invent Pass.
 */

import { useRef, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@dweb/ui-kit/avatar";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { Textarea } from "@dweb/ui-kit/textarea";
import { HUMAN_FIRST_HFR16_IDENTITY_HELPER } from "../human-first-remaster-hfr16";
import { HUMAN_FIRST_HFR30_STAMP } from "../human-first-remaster-hfr30";
import {
  FRIEND_CODE_PREFIX,
  FRIEND_CODE_SUFFIX_LENGTH,
  isCanonicalFriendCode,
} from "./friend-code-format";
import type { FriendCodeUniqueness } from "./friend-code-uniqueness";
import { LOCAL_AVATAR_ACCEPT } from "./local-avatar-file";
import { ProfileCompletenessStrip } from "./ProfileCompletenessStrip";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SETTINGS_IDENTITY_DENSIFY_SID1_STAMP } from "./settings-identity-densify-sid1";
import { SETTINGS_IDENTITY_MICRO_SIM1_STAMP } from "./settings-identity-micro-sim1";
import { SETTINGS_IDENTITY_POLISH_WAVE1_STAMP } from "./settings-identity-polish-wave1";
import { SETTINGS_IDENTITY_REFINE_SIR1_STAMP } from "./settings-identity-refine-sir1";
import { SETTINGS_PROFILE_DONOR_EXTRACT_SPDE1_STAMP } from "./settings-profile-donor-extract-spde1";
import { SettingsActionDock } from "./SettingsActionDock";
import { SettingsSectionCard } from "./SettingsSectionCard";
import { VITE_SETTINGS_DESCRIPTION_MAX_CHARS } from "./vite-settings-residue";

export type SettingsIdentityCardProps = Readonly<{
  profileId: string;
  displayName: string;
  onDisplayNameChange: (value: string) => void;
  username: string;
  onUsernameChange: (value: string) => void;
  description: string;
  onDescriptionChange: (value: string) => void;
  avatarUrl: string;
  onAvatarFileSelected: (file: File) => void;
  onClearAvatar?: () => void;
  onSubmit: (event: FormEvent) => void;
  /** Baseline used to enable Save only when dirty. */
  savedDisplayName?: string;
  savedUsername?: string;
  savedDescription?: string;
  savedAvatarUrl?: string;
  savedFriendCodeSuffix?: string;
  profileCount?: number;
  /** Editable 6-char suffix for OBSCUR-XXXXXX. */
  friendCodeSuffix: string;
  onFriendCodeSuffixChange: (value: string) => void;
  onRandomFriendCode?: () => void;
  onCopyFriendCode?: () => void;
  friendCodeUniqueness?: FriendCodeUniqueness;
  onExportLocalFace?: () => void;
  onImportLocalFace?: (raw: string) => void;
  children?: ReactNode;
}>;

const initialsFrom = (displayName: string, username: string, profileId: string): string => {
  const name = displayName.trim() || username.trim();
  if (name.length > 0) {
    const parts = name.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0]!.slice(0, 1)}${parts[1]!.slice(0, 1)}`.toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  }
  const id = profileId.trim() || "?";
  return id.slice(0, 2).toUpperCase();
};

export function SettingsIdentityCard(props: SettingsIdentityCardProps) {
  const importInputRef = useRef<HTMLInputElement>(null);
  const avatarInputRef = useRef<HTMLInputElement>(null);
  const hasName = props.displayName.trim().length > 0;
  const hasUsername = props.username.trim().length > 0;
  const hasDescription = props.description.trim().length > 0;
  const hasAvatar = props.avatarUrl.trim().length > 0;
  const friendCode = props.friendCodeSuffix.trim().length > 0
    ? `${FRIEND_CODE_PREFIX}-${props.friendCodeSuffix.trim().toUpperCase()}`
    : "";
  const hasFriendCode = isCanonicalFriendCode(friendCode);
  const friendCodeDuplicate = props.friendCodeUniqueness?.status === "duplicate";
  const hasProfiles = (props.profileCount ?? 0) > 0;
  const completeCount = Number(hasName) + Number(hasUsername) + Number(hasDescription)
    + Number(hasAvatar) + Number(hasFriendCode && !friendCodeDuplicate) + Number(hasProfiles);
  const completeTotal = 6;
  const initials = initialsFrom(props.displayName, props.username, props.profileId);
  const savedDisplayName = props.savedDisplayName ?? props.displayName;
  const savedUsername = props.savedUsername ?? props.username;
  const savedDescription = props.savedDescription ?? props.description;
  const savedAvatarUrl = props.savedAvatarUrl ?? props.avatarUrl;
  const savedFriendCodeSuffix = props.savedFriendCodeSuffix ?? props.friendCodeSuffix;
  const dirty = props.displayName.trim() !== savedDisplayName.trim()
    || props.username.trim() !== savedUsername.trim()
    || props.description.trim() !== savedDescription.trim()
    || props.avatarUrl.trim() !== savedAvatarUrl.trim()
    || props.friendCodeSuffix.trim().toUpperCase() !== savedFriendCodeSuffix.trim().toUpperCase();
  const saveBlocked = friendCodeDuplicate;
  const heroLabel = hasName
    ? props.displayName.trim()
    : hasUsername
      ? props.username.trim()
      : "Unnamed profile";

  /* SID1 — chip order follows the form (donor density · not completion-time shuffle). */
  const completenessItems = [
    { id: "avatar", label: "Avatar", complete: hasAvatar },
    { id: "display-name", label: "Display name", complete: hasName },
    { id: "username", label: "Username", complete: hasUsername },
    { id: "description", label: "Description", complete: hasDescription },
    { id: "friend-code", label: "Friend code", complete: hasFriendCode && !friendCodeDuplicate },
    { id: "profiles", label: "Profiles", complete: hasProfiles },
  ] as const;

  const openAvatarPicker = (): void => {
    avatarInputRef.current?.click();
  };

  const onImportFile = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || !props.onImportLocalFace) {
      return;
    }
    void file.text().then((raw) => {
      props.onImportLocalFace?.(raw);
    });
  };

  const onAvatarFile = (event: ChangeEvent<HTMLInputElement>): void => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }
    props.onAvatarFileSelected(file);
  };

  return (
    <SettingsSectionCard
      testId="settings-identity-card"
      surface="flush"
      className={`settings-identity-card settings-identity-card--${HUMAN_FIRST_HFR30_STAMP} settings-identity-card--${SETTINGS_IDENTITY_REFINE_SIR1_STAMP} settings-identity-card--${SETTINGS_PROFILE_DONOR_EXTRACT_SPDE1_STAMP} settings-identity-card--${SETTINGS_IDENTITY_POLISH_WAVE1_STAMP} settings-identity-card--${SETTINGS_IDENTITY_DENSIFY_SID1_STAMP} settings-identity-card--${SETTINGS_IDENTITY_MICRO_SIM1_STAMP} settings-identity-card--${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <div
        className={`settings-identity-sip1-root settings-identity-sip1-root--${SETTINGS_IDENTITY_DENSIFY_SID1_STAMP} settings-identity-sip1-root--${SETTINGS_IDENTITY_MICRO_SIM1_STAMP}`}
        data-testid="settings-identity-sip1"
        data-sip1={SETTINGS_IDENTITY_POLISH_WAVE1_STAMP}
        data-sid1={SETTINGS_IDENTITY_DENSIFY_SID1_STAMP}
        data-sim1={SETTINGS_IDENTITY_MICRO_SIM1_STAMP}
        data-obscur-visual={`${SETTINGS_IDENTITY_POLISH_WAVE1_STAMP} ${SETTINGS_IDENTITY_DENSIFY_SID1_STAMP} ${SETTINGS_IDENTITY_MICRO_SIM1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      >
      <ProfileCompletenessStrip items={completenessItems} />

      <div
        className="settings-identity-card-hero settings-identity-card-hero--centered settings-identity-card-hero--spde1"
        data-testid="settings-identity-avatar-field"
      >
        <button
          type="button"
          className="settings-identity-avatar-button"
          data-testid="settings-identity-avatar-button"
          aria-label={hasAvatar ? "Change profile picture" : "Choose profile picture"}
          onClick={openAvatarPicker}
        >
          <Avatar className="settings-identity-avatar" data-testid="settings-identity-avatar">
            {hasAvatar ? (
              <AvatarImage src={props.avatarUrl.trim()} alt="" data-testid="settings-identity-avatar-image" />
            ) : null}
            <AvatarFallback className="settings-identity-avatar-fallback">
              {initials}
            </AvatarFallback>
          </Avatar>
          <span className="settings-identity-avatar-cue" aria-hidden="true">
            Change
          </span>
        </button>
        <input
          ref={avatarInputRef}
          type="file"
          accept={LOCAL_AVATAR_ACCEPT}
          className="sr-only"
          data-testid="settings-avatar-file-input"
          onChange={onAvatarFile}
        />
        <div className="settings-identity-card-meta">
          <p className="settings-identity-card-name" data-testid="settings-identity-card-name">
            {heroLabel}
          </p>
          {hasUsername ? (
            <p className="settings-identity-card-handle" data-testid="settings-identity-card-username">
              @{props.username.trim()}
            </p>
          ) : null}
        </div>
        <div className="settings-identity-avatar-actions" data-testid="settings-avatar-label">
          <Button
            type="button"
            size="sm"
            variant="secondary"
            data-testid="settings-avatar-choose"
            onClick={openAvatarPicker}
          >
            {hasAvatar ? "Change Image" : "Choose Image"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            data-testid="settings-avatar-clear"
            disabled={!hasAvatar || !props.onClearAvatar}
            onClick={() => props.onClearAvatar?.()}
          >
            Clear
          </Button>
        </div>
        <p className="sr-only" data-testid="settings-avatar-helper">
          Picture from this device.
        </p>
        {/* SIM1 — one muted local line on face · NIP-96 invent stays lab soak */}
        <p
          className="settings-identity-helper settings-identity-helper--compact"
          data-testid="settings-avatar-local-lede"
        >
          Stored on this device only.
        </p>
        <p className="sr-only" data-lab-soak-panel="true">
          Stored locally · not uploaded to relays from here · NIP-96 upload Pass not claimed.
        </p>
      </div>

      <div
        className="settings-identity-completeness sr-only"
        data-testid="settings-identity-completeness"
        data-lab-soak-panel="true"
        aria-label={`Profile completeness ${completeCount} of ${completeTotal}`}
      >
        <div className="settings-identity-completeness-head">
          <span>Profile completeness</span>
          <span data-testid="settings-identity-completeness-count">
            {completeCount}/{completeTotal}
          </span>
        </div>
        <div className="settings-identity-completeness-track" aria-hidden="true">
          <span
            className="settings-identity-completeness-fill"
            data-complete={completeCount}
            style={{ width: `${(completeCount / completeTotal) * 100}%` }}
          />
        </div>
        <ul className="settings-identity-completeness-list">
          <li data-done={hasName ? "true" : "false"}>Display name</li>
          <li data-done={hasUsername ? "true" : "false"}>Username</li>
          <li data-done={hasDescription ? "true" : "false"}>Description</li>
          <li data-done={hasAvatar ? "true" : "false"}>Avatar</li>
          <li data-done={hasFriendCode ? "true" : "false"}>Friend code</li>
          <li data-done={hasProfiles ? "true" : "false"}>Profiles on device</li>
        </ul>
      </div>

      <form className="settings-identity-form" onSubmit={props.onSubmit}>
        <h3 className="sr-only" data-testid="settings-identity-title" data-door-duplicate-header="true">
          Identity
        </h3>
        <div className="settings-identity-field">
          <Label htmlFor="settings-display-name" data-testid="settings-display-name-label">
            Display name
          </Label>
          <Input
            id="settings-display-name"
            type="text"
            data-testid="settings-display-name"
            value={props.displayName}
            onChange={(event) => props.onDisplayNameChange(event.target.value)}
            placeholder="Optional display name"
            autoComplete="nickname"
          />
          <span className="sr-only" data-testid="settings-display-name-placeholder">
            Optional display name
          </span>
          <p className="settings-identity-helper" data-testid="settings-identity-helper">
            {HUMAN_FIRST_HFR16_IDENTITY_HELPER}
          </p>
        </div>

        <div className="settings-identity-field">
          <Label htmlFor="settings-username" data-testid="settings-username-label">
            Username
          </Label>
          <Input
            id="settings-username"
            type="text"
            data-testid="settings-username"
            value={props.username}
            onChange={(event) => props.onUsernameChange(event.target.value)}
            placeholder="Optional username"
            autoComplete="username"
          />
          <p className="settings-identity-helper" data-testid="settings-username-helper">
            Local handle for this profile.
          </p>
        </div>

        <div className="settings-identity-field" data-testid="settings-identity-description-field">
          <Label htmlFor="settings-description" data-testid="settings-description-label">
            Description
          </Label>
          <Textarea
            id="settings-description"
            data-testid="settings-description"
            value={props.description}
            onChange={(event) => props.onDescriptionChange(event.target.value)}
            placeholder="Optional local bio"
            rows={3}
            maxLength={VITE_SETTINGS_DESCRIPTION_MAX_CHARS}
          />
          <div className="settings-identity-description-meta">
            <p className="settings-identity-helper" data-testid="settings-description-helper">
              Shown in Discovery on this device.
            </p>
            <span
              className="settings-identity-description-count"
              data-testid="settings-description-count"
            >
              {props.description.trim().length}/{VITE_SETTINGS_DESCRIPTION_MAX_CHARS}
            </span>
          </div>
          <p className="sr-only" data-lab-soak-panel="true">
            Not published to relays from here.
          </p>
        </div>

        <div className="settings-identity-field settings-identity-friend-code" data-testid="settings-identity-friend-code">
          <Label htmlFor="settings-friend-code" data-testid="settings-friend-code-label">
            Friend code
          </Label>
          <div className="settings-identity-friend-code-row" data-testid="settings-friend-code-editor">
            <span className="settings-identity-friend-code-prefix" data-testid="settings-friend-code-prefix">
              {FRIEND_CODE_PREFIX}-
            </span>
            <Input
              id="settings-friend-code"
              type="text"
              data-testid="settings-friend-code-suffix"
              value={props.friendCodeSuffix}
              onChange={(event) => props.onFriendCodeSuffixChange(event.target.value)}
              placeholder="XXXXXX"
              maxLength={FRIEND_CODE_SUFFIX_LENGTH}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={friendCodeDuplicate}
            />
            <Button
              type="button"
              size="sm"
              variant="secondary"
              data-testid="settings-friend-code-random"
              disabled={!props.onRandomFriendCode}
              onClick={() => props.onRandomFriendCode?.()}
            >
              Random
            </Button>
            <Button
              type="button"
              size="icon"
              variant="secondary"
              className="settings-friend-code-copy"
              data-testid="settings-friend-code-copy"
              aria-label="Copy friend code"
              title="Copy friend code"
              disabled={!hasFriendCode || friendCodeDuplicate || !props.onCopyFriendCode}
              onClick={() => props.onCopyFriendCode?.()}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="9" y="9" width="13" height="13" rx="2" />
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
              </svg>
            </Button>
          </div>
          {friendCodeDuplicate ? (
            <p className="settings-identity-error" role="alert" data-testid="settings-friend-code-duplicate">
              This code is already used by another profile on this device
              {props.friendCodeUniqueness?.status === "duplicate"
                ? ` (${props.friendCodeUniqueness.ownerProfileId})`
                : ""}
              . Try Random.
            </p>
          ) : props.friendCodeUniqueness?.status === "available" && hasFriendCode ? (
            <p className="settings-identity-ok" data-testid="settings-friend-code-available">
              Available on this device.
            </p>
          ) : null}
          <p className="settings-identity-helper" data-testid="settings-friend-code-helper">
            {FRIEND_CODE_SUFFIX_LENGTH}-character suffix · checked on this device.
          </p>
        </div>

        <SettingsActionDock testId="settings-identity-action-dock">
          <Button
            type="submit"
            className="settings-identity-save bg-gradient-primary"
            data-testid="settings-save-identity"
            disabled={!dirty || saveBlocked}
            aria-disabled={!dirty || saveBlocked}
          >
            Save identity
          </Button>
        </SettingsActionDock>
      </form>

      {/* SIM1 — secondary toolbar under Save · ≠ competing primary CTA */}
      <div
        className={`settings-identity-storage settings-identity-storage--sip1 settings-identity-storage--footer settings-identity-storage--${SETTINGS_IDENTITY_MICRO_SIM1_STAMP}`}
        data-testid="settings-identity-storage"
        data-sim1={SETTINGS_IDENTITY_MICRO_SIM1_STAMP}
      >
        <p className="settings-identity-storage-title">Local backup</p>
        <p
          className="sr-only"
          data-testid="settings-identity-storage-honesty"
          data-lab-soak-panel="true"
        >
          Profile face data stays local to this hard profile. It is not synced through relays.
          Continuity sealed backup is separate when you need keys and trust state.
        </p>
        <div className="settings-identity-storage-actions">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            data-testid="settings-identity-export"
            disabled={!props.onExportLocalFace}
            onClick={() => props.onExportLocalFace?.()}
          >
            Export
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            data-testid="settings-identity-import"
            disabled={!props.onImportLocalFace}
            onClick={() => importInputRef.current?.click()}
          >
            Import
          </Button>
          <input
            ref={importInputRef}
            type="file"
            accept="application/json,.json"
            className="sr-only"
            data-testid="settings-identity-import-input"
            onChange={onImportFile}
          />
        </div>
      </div>

      {props.children}
      </div>
    </SettingsSectionCard>
  );
}
