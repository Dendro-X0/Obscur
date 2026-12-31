import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@dweb/ui-kit/button";
import { cn } from "@dweb/ui-kit/cn";
import { HUMAN_FIRST_HFR8_TITLEBAR_FALLBACK_NAME } from "../human-first-remaster-hfr8";
import { HUMAN_FIRST_HFR32_STAMP } from "../human-first-remaster-hfr32";
import { useRemasterI18n } from "../i18n";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { ProfilesManageDoor } from "../profiles/ProfilesManageDoor";
import { ProfilesPickerDoor } from "../profiles/ProfilesPickerDoor";
import { REMASTER_OPEN_PROFILES_MANAGE_EVENT } from "../profiles/open-profiles-manage-event";
import type { ProfilesStoreProfileRow } from "../profiles/profiles-store-ports";
import { RemasterConfirmDialog } from "./RemasterConfirmDialog";
import type { RemasterTitleBarChrome } from "./title-bar-chrome";

/**
 * R12 / PD1 / V2 / TB1 / HFR8 / HFR32 — unlocked profile capsule + Lock confirm + hard-profiles menu.
 * Donor densify from desktop title-bar profile switcher / app-lock confirm · ≠ multi-profile Pass invent · ≠ PWA dump.
 */

export type TitleBarProfileChipProps = Readonly<{
  chrome: RemasterTitleBarChrome;
}>;

const shortProfileLabel = (profileId: string): string => {
  const trimmed = profileId.trim();
  if (trimmed.length <= 16) {
    return trimmed;
  }
  return `${trimmed.slice(0, 8)}…${trimmed.slice(-4)}`;
};

const formatPubkeyPreview = (publicKeyHex: string | undefined): string | null => {
  const hex = (publicKeyHex ?? "").trim().toLowerCase();
  if (!/^[0-9a-f]{16,}$/.test(hex)) {
    return null;
  }
  if (hex.length <= 16) {
    return hex;
  }
  return `${hex.slice(0, 8)}...${hex.slice(-8)}`;
};

const initialsFor = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return "?";
  }
  if (parts.length === 1) {
    return parts[0]!.slice(0, 2).toUpperCase();
  }
  return `${parts[0]!.slice(0, 1)}${parts[1]!.slice(0, 1)}`.toUpperCase();
};

const TitleBarIcon = (props: Readonly<{ children: ReactNode; className?: string }>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={props.className ?? "h-3.5 w-3.5"}
    aria-hidden="true"
  >
    {props.children}
  </svg>
);

const LockIcon = ({ className }: { className?: string }) => (
  <TitleBarIcon className={className}>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </TitleBarIcon>
);

const ChevronIcon = ({ className }: { className?: string }) => (
  <TitleBarIcon className={className}>
    <path d="m6 9 6 6 6-6" />
  </TitleBarIcon>
);

const UserPlusIcon = ({ className }: { className?: string }) => (
  <TitleBarIcon className={className}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="19" x2="19" y1="8" y2="14" />
    <line x1="22" x2="16" y1="11" y2="11" />
  </TitleBarIcon>
);

const SettingsIcon = ({ className }: { className?: string }) => (
  <TitleBarIcon className={className}>
    <path d="M4 21v-7" />
    <path d="M4 10V3" />
    <path d="M12 21v-9" />
    <path d="M12 8V3" />
    <path d="M20 21v-5" />
    <path d="M20 12V3" />
    <path d="M2 14h4" />
    <path d="M10 8h4" />
    <path d="M18 16h4" />
  </TitleBarIcon>
);

export function TitleBarProfileChip(props: TitleBarProfileChipProps) {
  const { t } = useRemasterI18n();
  const [menuOpen, setMenuOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);
  const [lockConfirmOpen, setLockConfirmOpen] = useState(false);
  const [rows, setRows] = useState<ReadonlyArray<ProfilesStoreProfileRow>>([]);
  const [menuStatus, setMenuStatus] = useState<string | null>(null);
  const [menuError, setMenuError] = useState<string | null>(null);
  const menuRootRef = useRef<HTMLDivElement | null>(null);
  const shellLocked = props.chrome.shellLocked === true;
  const trimmedName = props.chrome.displayName.trim();
  const label = shellLocked
    ? (trimmedName || "Profiles")
    : (trimmedName || HUMAN_FIRST_HFR8_TITLEBAR_FALLBACK_NAME);
  const pubkeyPreview = formatPubkeyPreview(props.chrome.publicKeyHex);
  const subtitle = shellLocked
    ? t("titlebar.chip.chooseBeforeUnlock")
    : (pubkeyPreview
      ? pubkeyPreview
      : (trimmedName
        ? shortProfileLabel(props.chrome.profileId)
        : t("titlebar.chip.thisDevice")));
  const avatarUrl = (props.chrome.avatarUrl ?? "").trim();
  const store = props.chrome.profilesStorePorts;

  const openLockConfirm = (): void => {
    setMenuOpen(false);
    setLockConfirmOpen(true);
  };

  const confirmLock = (): void => {
    setLockConfirmOpen(false);
    props.chrome.onLock();
  };

  useEffect(() => {
    if (!menuOpen || !store) {
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const snapshot = await store.getIsolationSnapshot();
        if (!cancelled) {
          setRows(snapshot.profiles);
          setMenuError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setRows([]);
          setMenuError(err instanceof Error ? err.message : String(err));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [menuOpen, store]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onPointerDown = (event: PointerEvent): void => {
      const target = event.target;
      if (target instanceof Node && menuRootRef.current?.contains(target)) {
        return;
      }
      setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!store) {
      return;
    }
    const onOpenManage = (): void => {
      setPickerOpen(false);
      setMenuOpen(false);
      setManageOpen(true);
    };
    window.addEventListener(REMASTER_OPEN_PROFILES_MANAGE_EVENT, onOpenManage);
    return () => {
      window.removeEventListener(REMASTER_OPEN_PROFILES_MANAGE_EVENT, onOpenManage);
    };
  }, [store]);

  const avatar = (
    <span
      className="titlebar-profile-avatar"
      data-testid="titlebar-profile-avatar"
      aria-hidden="true"
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt="" className="titlebar-profile-avatar-img" draggable={false} />
      ) : (
        <span className="titlebar-profile-avatar-fallback">{initialsFor(label)}</span>
      )}
    </span>
  );

  return (
    <div
      className={`titlebar-profile-chip titlebar-profile-chip--${HUMAN_FIRST_HFR32_STAMP} titlebar-profile-chip--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="titlebar-profile-chip"
      data-obscur-visual={`tb1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-hfr32={HUMAN_FIRST_HFR32_STAMP}
      data-profile-id={props.chrome.profileId}
      data-profiles-menu={store ? "true" : "false"}
      data-shell-locked={shellLocked ? "true" : "false"}
    >
      <div className="titlebar-profile-actions" data-testid="titlebar-profile-actions">
        {!shellLocked ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="titlebar-action titlebar-action-lock titlebar-action-lock-icon"
            data-testid="titlebar-lock"
            aria-label={t("titlebar.lock.aria")}
            onClick={openLockConfirm}
          >
            <LockIcon className="h-3.5 w-3.5" />
            <span className="sr-only">{t("titlebar.lock")}</span>
          </Button>
        ) : null}

        <div className="relative" ref={menuRootRef} data-testid="titlebar-profiles-menu-root">
          <button
            type="button"
            className="titlebar-profile-capsule"
            data-testid="titlebar-profiles-menu"
            aria-label={t("titlebar.menu.aria")}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            onClick={() => {
              setMenuOpen((open) => !open);
              setMenuStatus(null);
              setMenuError(null);
            }}
          >
            {avatar}
            <span className="titlebar-profile-chip-text" title={props.chrome.profileId}>
              <span className="titlebar-profile-chip-name" data-testid="titlebar-profile-name">
                {label}
              </span>
              <span className="titlebar-profile-chip-sub" data-testid="titlebar-profile-sub">
                {subtitle}
              </span>
            </span>
            <ChevronIcon
              className={cn(
                "titlebar-profile-chevron h-4 w-4 shrink-0 text-muted-foreground transition-transform",
                menuOpen ? "rotate-180" : "",
              )}
            />
          </button>

          {menuOpen ? (
            <div
              className="titlebar-profiles-menu-panel absolute right-0 top-full z-[10020] mt-2 w-[20rem] overflow-hidden rounded-2xl border border-black/10 bg-white/95 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-zinc-950/95"
              data-testid="titlebar-profiles-menu-panel"
              role="menu"
            >
              <div className="border-b border-black/10 px-4 py-3 dark:border-white/10">
                <div className="flex items-center gap-3">
                  <span className="titlebar-profile-avatar titlebar-profile-avatar--lg" aria-hidden="true">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="" className="titlebar-profile-avatar-img" draggable={false} />
                    ) : (
                      <span className="titlebar-profile-avatar-fallback">{initialsFor(label)}</span>
                    )}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {label}
                    </div>
                    <div className="truncate text-xs text-zinc-500 dark:text-zinc-400">
                      {pubkeyPreview ?? shortProfileLabel(props.chrome.profileId)}
                    </div>
                  </div>
                  <span
                    className="rounded-full bg-emerald-500/15 px-2 py-1 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400"
                    data-testid="titlebar-profiles-this-window"
                  >
                    {t("titlebar.menu.thisWindow")}
                  </span>
                </div>
                <p
                  className="mt-2 text-[11px] text-zinc-500 dark:text-zinc-400"
                  data-testid="titlebar-profiles-menu-honesty"
                >
                  {shellLocked
                    ? t("titlebar.menu.honesty.locked")
                    : t("titlebar.menu.honesty")}
                </p>
              </div>

              {menuError ? (
                <p className="muted px-4 py-2" role="alert" data-testid="titlebar-profiles-menu-error">
                  {menuError}
                </p>
              ) : null}
              {menuStatus ? (
                <p className="muted px-4 py-2" data-testid="titlebar-profiles-menu-status">
                  {menuStatus}
                </p>
              ) : null}

              <div className="grid grid-cols-1 gap-2 p-3">
                {store ? (
                  <Button
                    type="button"
                    size="sm"
                    className="w-full justify-start gap-2"
                    data-testid="titlebar-profiles-manage"
                    onClick={() => {
                      setMenuOpen(false);
                      setPickerOpen(true);
                    }}
                  >
                    <UserPlusIcon className="h-3.5 w-3.5" />
                    {t("titlebar.menu.manageProfiles")}
                  </Button>
                ) : null}
                {!shellLocked ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="w-full justify-start gap-2"
                    data-testid="titlebar-menu-lock"
                    onClick={openLockConfirm}
                  >
                    <LockIcon className="h-3.5 w-3.5" />
                    {t("titlebar.lock")}
                  </Button>
                ) : null}
                {store ? (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="w-full justify-start gap-2"
                    data-testid="titlebar-profiles-advanced"
                    onClick={() => {
                      setMenuOpen(false);
                      setManageOpen(true);
                    }}
                  >
                    <SettingsIcon className="h-3.5 w-3.5" />
                    {t("titlebar.menu.advanced")}
                  </Button>
                ) : null}
              </div>

              {store && rows.length > 0 ? (
                <div className="border-t border-black/10 px-3 pb-3 pt-1 dark:border-white/10">
                  <ul data-testid="titlebar-profiles-menu-list" className="grid gap-1">
                    {rows.map((row) => {
                      const isCurrent = row.profileId === props.chrome.profileId;
                      return (
                        <li
                          key={row.profileId}
                          data-testid="titlebar-profiles-menu-row"
                          data-profile-id={row.profileId}
                          data-active={isCurrent ? "true" : "false"}
                        >
                          <div className="flex items-center justify-between gap-2 py-1">
                            <span className="truncate text-xs">
                              {row.label}
                              {isCurrent ? ` · ${t("titlebar.menu.thisWindowShort")}` : ""}
                            </span>
                            <Button
                              type="button"
                              size="sm"
                              variant="outline"
                              disabled={isCurrent}
                              data-testid="titlebar-profiles-open-window"
                              onClick={() => {
                                void (async () => {
                                  try {
                                    await store.openProfileWindow(row.profileId);
                                    setMenuStatus(
                                      shellLocked
                                        ? t("titlebar.menu.open.status.locked")
                                        : t("titlebar.menu.open.status"),
                                    );
                                    setMenuError(null);
                                  } catch (err) {
                                    setMenuError(
                                      err instanceof Error ? err.message : String(err),
                                    );
                                    setMenuStatus(null);
                                  }
                                })();
                              }}
                            >
                              {t("titlebar.menu.open")}
                            </Button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {!shellLocked ? (
        <RemasterConfirmDialog
          isOpen={lockConfirmOpen}
          onClose={() => setLockConfirmOpen(false)}
          onConfirm={confirmLock}
          title={t("titlebar.lock.confirmTitle")}
          description={t("titlebar.lock.confirmDesc")}
          confirmLabel={t("titlebar.lock.confirmAction")}
          cancelLabel={t("common.cancel")}
          variant="primary"
          contentTestId="titlebar-lock-confirm"
          titleTestId="titlebar-lock-confirm-title"
          descriptionTestId="titlebar-lock-confirm-desc"
          confirmTestId="titlebar-lock-confirm-yes"
          cancelTestId="titlebar-lock-confirm-cancel"
        />
      ) : null}

      {store ? (
        <ProfilesPickerDoor
          open={pickerOpen}
          activeProfileId={props.chrome.profileId}
          ports={store}
          onClose={() => setPickerOpen(false)}
          onAdvanced={() => {
            setPickerOpen(false);
            setManageOpen(true);
          }}
        />
      ) : null}

      {store ? (
        <ProfilesManageDoor
          open={manageOpen}
          activeProfileId={props.chrome.profileId}
          ports={store}
          onClose={() => setManageOpen(false)}
        />
      ) : null}
    </div>
  );
}
