import { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "@dweb/ui-kit/avatar";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@dweb/ui-kit/dropdown-menu";
import { EmptyState } from "@dweb/ui-kit/empty-state";
import { HUMAN_FIRST_HFR16_STAMP } from "../human-first-remaster-hfr16";
import { HUMAN_FIRST_HFR23_STAMP } from "../human-first-remaster-hfr23";
import { HUMAN_FIRST_HFR30_STAMP } from "../human-first-remaster-hfr30";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { SETTINGS_IDENTITY_POLISH_WAVE1_STAMP } from "../settings/settings-identity-polish-wave1";
import { SETTINGS_IDENTITY_REFINE_SIR1_STAMP } from "../settings/settings-identity-refine-sir1";
import { SettingsSectionCard } from "../settings/SettingsSectionCard";
import { S4_VISUAL_STAMP } from "../settings/s4-permissions-budgets";
import type {
  ProfilesStorePorts,
  ProfilesStoreProfileRow,
} from "./profiles-store-ports";

/**
 * PD1 / S4 / HFR16 / HFR23 / HFR30 / SIP1 — hard-profiles manage (card + ⋯ overflow).
 * ≠ multi-profile Pass invent · ≠ Soft L3 invent · ≠ legacy shell dump.
 */

export type ProfilesManagePanelProps = Readonly<{
  activeProfileId: string;
  ports: ProfilesStorePorts;
  onProfileCountChange?: (count: number) => void;
}>;

const rowInitials = (label: string, profileId: string): string => {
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

export function ProfilesManagePanel(props: ProfilesManagePanelProps) {
  const [rows, setRows] = useState<ReadonlyArray<ProfilesStoreProfileRow>>([]);
  const [createLabel, setCreateLabel] = useState("");
  const [renameDrafts, setRenameDrafts] = useState<Readonly<Record<string, string>>>({});
  const [renameOpenId, setRenameOpenId] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const activeId = props.activeProfileId.trim();
  const onProfileCountChange = props.onProfileCountChange;

  const refresh = async (): Promise<void> => {
    const snapshot = await props.ports.getIsolationSnapshot();
    setRows(snapshot.profiles);
    onProfileCountChange?.(snapshot.profiles.length);
    setRenameDrafts((prev) => {
      const next: Record<string, string> = { ...prev };
      for (const row of snapshot.profiles) {
        if (next[row.profileId] === undefined) {
          next[row.profileId] = row.label;
        }
      }
      return next;
    });
  };

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      try {
        await refresh();
        if (!cancelled) {
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setRows([]);
          onProfileCountChange?.(0);
          setError(err instanceof Error ? err.message : String(err));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.ports, props.activeProfileId]);

  const run = async (action: () => Promise<void>, okStatus: string): Promise<void> => {
    setBusy(true);
    setError(null);
    try {
      await action();
      await refresh();
      setStatus(okStatus);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
      setStatus(null);
    } finally {
      setBusy(false);
    }
  };

  return (
    <SettingsSectionCard
      title="Profiles on this device"
      titleTestId="profiles-manage-title"
      testId="profiles-manage"
      surface="flush"
      className={`profiles-manage profiles-manage--${S4_VISUAL_STAMP} profiles-manage--${HUMAN_FIRST_HFR16_STAMP} profiles-manage--${HUMAN_FIRST_HFR23_STAMP} profiles-manage--${HUMAN_FIRST_HFR30_STAMP} profiles-manage--${SETTINGS_IDENTITY_REFINE_SIR1_STAMP} profiles-manage--${SETTINGS_IDENTITY_POLISH_WAVE1_STAMP} profiles-manage--${PRE_BETA8_VISUAL_PORT_STAMP}`}
    >
      <div
        className={`profiles-manage-sip1-root profiles-manage-sip1-root--${PRE_BETA8_VISUAL_PORT_STAMP}`}
        data-testid="profiles-manage-sip1"
        data-sip1={SETTINGS_IDENTITY_POLISH_WAVE1_STAMP}
        data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
        data-obscur-visual={S4_VISUAL_STAMP}
        data-sip1-visual={`${SETTINGS_IDENTITY_POLISH_WAVE1_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      >
      <div className="profiles-manage-toolbar" data-testid="profiles-manage-toolbar">
        <p className="muted profiles-manage-honesty" data-testid="profiles-manage-honesty">
          One window is one hard profile. Create, rename, remove, or open another window.
        </p>
        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={busy}
          className="profiles-manage-refresh"
          data-testid="profiles-manage-refresh"
          onClick={() => {
            void run(async () => undefined, "Profiles refreshed");
          }}
        >
          Refresh
        </Button>
      </div>
      <p
        className="sr-only"
        data-testid="profiles-manage-invent"
        data-lab-soak-panel="true"
      >
        multi-profile Pass not claimed · ≠ Soft L3 invent · ≠ Tor Verified.
      </p>

      <div className="profiles-manage-create" data-testid="profiles-manage-create">
        <label className="sr-only" htmlFor="profiles-manage-create-input">
          New profile label
        </label>
        <Input
          id="profiles-manage-create-input"
          data-testid="profiles-manage-create-input"
          type="text"
          value={createLabel}
          disabled={busy}
          placeholder="New profile label"
          onChange={(event) => setCreateLabel(event.target.value)}
          onKeyDown={(event) => {
            if (event.key !== "Enter") {
              return;
            }
            event.preventDefault();
            if (busy || !createLabel.trim()) {
              return;
            }
            void run(async () => {
              const { openFreshProfileWindowForAccount } = await import(
                "../account-window-isolation-ai1"
              );
              await openFreshProfileWindowForAccount({
                label: createLabel,
                profilesStorePorts: props.ports,
              });
              setCreateLabel("");
            }, "New profile window opened");
          }}
        />
        <Button
          type="button"
          variant="outline"
          disabled={busy || !createLabel.trim()}
          data-testid="profiles-manage-create-submit"
          onClick={() => {
            void run(async () => {
              const { openFreshProfileWindowForAccount } = await import(
                "../account-window-isolation-ai1"
              );
              await openFreshProfileWindowForAccount({
                label: createLabel,
                profilesStorePorts: props.ports,
              });
              setCreateLabel("");
            }, "New profile window opened");
          }}
        >
          Create & open
        </Button>
      </div>

      {error ? (
        <p className="muted" role="alert" data-testid="profiles-manage-error">
          {error}
        </p>
      ) : null}
      {status ? (
        <p className="muted" data-testid="profiles-manage-status">
          {status}
          <span className="sr-only" data-lab-soak-panel="true"> · multi-profile Pass not claimed</span>
        </p>
      ) : null}

      {rows.length === 0 ? (
        <div data-testid="profiles-manage-empty" className="profiles-manage-empty">
          <EmptyState
            type="contacts"
            title="No profiles yet"
            description="Enter a label above and create one."
            className="profiles-manage-empty--sip1 min-h-[8rem] p-3"
          />
        </div>
      ) : (
        <ul className="profiles-manage-list" data-testid="profiles-manage-list">
          {rows.map((row) => {
            const isActive = row.profileId === activeId;
            const renaming = renameOpenId === row.profileId;
            return (
              <li
                key={row.profileId}
                className="profiles-manage-row"
                data-testid="profiles-manage-row"
                data-profile-id={row.profileId}
                data-active={isActive ? "true" : "false"}
              >
                <div className="profiles-manage-row-main">
                  <Avatar className="profiles-manage-row-avatar">
                    <AvatarFallback>
                      {rowInitials(row.label, row.profileId)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="profiles-manage-row-meta">
                    <strong data-testid="profiles-manage-row-label">{row.label}</strong>
                    {isActive ? (
                      <span
                        className="profiles-manage-active-pill settings-window-mark"
                        data-testid="profiles-manage-active-pill"
                      >
                        This window
                      </span>
                    ) : null}
                  </div>
                </div>
                <div className="profiles-manage-row-actions">
                  {renaming ? (
                    <>
                      <label className="sr-only" htmlFor={`profiles-manage-rename-${row.profileId}`}>
                        Rename {row.label}
                      </label>
                      <Input
                        id={`profiles-manage-rename-${row.profileId}`}
                        data-testid="profiles-manage-rename-input"
                        type="text"
                        value={renameDrafts[row.profileId] ?? row.label}
                        disabled={busy}
                        onChange={(event) => {
                          const value = event.target.value;
                          setRenameDrafts((prev) => ({ ...prev, [row.profileId]: value }));
                        }}
                      />
                      <Button
                        type="button"
                        size="sm"
                        disabled={busy}
                        data-testid="profiles-manage-rename"
                        onClick={() => {
                          void run(
                            async () => {
                              await props.ports.renameProfile(
                                row.profileId,
                                renameDrafts[row.profileId] ?? row.label,
                              );
                              setRenameOpenId(null);
                            },
                            "Profile renamed",
                          );
                        }}
                      >
                        Save name
                      </Button>
                    </>
                  ) : (
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          disabled={busy}
                          data-testid="profiles-manage-row-menu"
                          aria-label={`Actions for ${row.label}`}
                        >
                          ⋯
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          data-testid="profiles-manage-rename-menu"
                          onSelect={() => setRenameOpenId(row.profileId)}
                        >
                          Rename
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          data-testid="profiles-manage-open-window"
                          disabled={isActive}
                          onSelect={() => {
                            void run(
                              async () => {
                                await props.ports.openProfileWindow(row.profileId);
                              },
                              "Opening profile window",
                            );
                          }}
                        >
                          Open window
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                          data-testid="profiles-manage-remove"
                          disabled={isActive || row.profileId === "default"}
                          className="text-red-600 focus:text-red-600"
                          onSelect={() => {
                            void run(
                              async () => {
                                await props.ports.removeProfile(row.profileId);
                              },
                              "Profile removed",
                            );
                          }}
                        >
                          Remove
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
      </div>
    </SettingsSectionCard>
  );
}
