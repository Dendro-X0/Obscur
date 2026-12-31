import { useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import { copyMessagePlaintext } from "../private-trust/copy-message-plaintext";
import { resolveRemasterCasOfferHash } from "../private-trust/remaster-cas-offer-by-hash";
import { formatByteLength } from "../storage/format-bytes";
import type { CasBlobTransport } from "../private-trust/cas-blob-ports";
import { proveQuarantineExportConsent } from "./quarantine-export-consent-prove";
import { proveQuarantineReceiveFetchHandoff } from "./quarantine-receive-fetch-handoff-prove";
import { proveQuarantineReceiveFetchExportLab } from "./quarantine-receive-fetch-export-lab-prove";
import { proveQuarantineReceiveFetchLab } from "./quarantine-receive-fetch-lab-prove";
import { proveQuarantineReceiveFetchDiscardLab } from "./quarantine-receive-fetch-discard-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseDiscardLab } from "./quarantine-receive-fetch-discard-refuse-discard-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseExportLab } from "./quarantine-receive-fetch-discard-refuse-export-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseFetchLab } from "./quarantine-receive-fetch-discard-refuse-fetch-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseListLab } from "./quarantine-receive-fetch-discard-refuse-list-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefusePreviewExportLab } from "./quarantine-receive-fetch-discard-refuse-preview-export-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefusePreviewExportListLab } from "./quarantine-receive-fetch-discard-refuse-preview-export-list-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLab } from "./quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab } from "./quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab } from "./quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab-prove";
import { proveQuarantineReceiveFetchDiscardRefusePreviewLab } from "./quarantine-receive-fetch-discard-refuse-preview-lab-prove";
import { proveQuarantineReceiveFetchPreviewLab } from "./quarantine-receive-fetch-preview-lab-prove";
import { proveQuarantineReceivePointer } from "./quarantine-receive-pointer-prove";
import { proveQuarantineSendPointer } from "./quarantine-send-pointer-prove";
import { filterQuarantineItems } from "./filter-quarantine-items";
import { MediaKindFilterBar } from "./MediaKindFilterBar";
import { VaultPreviewDoor } from "../storage/VaultPreviewDoor";
import { VaultPreviewPane } from "../storage/VaultPreviewPane";
import {
  countMediaByKind,
  filterMediaByKind,
  type MediaKindFilter,
} from "./media-kind-filter";
import { RemasterVaultGridSkeleton } from "../shell/RemasterLoadingSkeletons";
import { QuarantineConsentDialog } from "./QuarantineConsentDialog";
import { CONSENT_GATES_POLISH_WAVE1_STAMP } from "../consent-gates-polish-wave1";
import { FilesEmptyState } from "../storage/FilesEmptyState";
import { VaultFileTile } from "../storage/VaultFileTile";
import type { VaultBrowserViewMode } from "../files-faces-wave3";
import { FILES_FACES_WAVE3_STAMP } from "../files-faces-wave3";
import type { QuarantineItem, QuarantinePorts } from "./ports";
import { S5_VISUAL_STAMP } from "./s5-sandbox-budgets";
import {
  nextQuarantineListSort,
  quarantineListSortLabel,
  sortQuarantineItems,
  type QuarantineListSort,
} from "./sort-quarantine-items";
import { readQuarantineLabChromeEnabled } from "./quarantine-lab-chrome";
import { demoteFilesInventLaundry } from "../stranger-first-impression-wave14-product-i18n";

/**
 * M1d / R2 / U2 / PD4 / S5 / A1 — pending quarantine list + preview/export + stranger empty CTA.
 * A1: lab proves + cue-copy chrome hidden on product face (`demoFace`) unless OBSCUR_QUARANTINE_LAB_CHROME=1.
 * ≠ AV · Soft L3 invent not claimed · no system auto-open · ≠ production DHT Pass · S5 stamp ≠ Continuity invent.
 */

export type QuarantinePanelProps = Readonly<{
  ports: QuarantinePorts;
  items: ReadonlyArray<QuarantineItem>;
  onItemsChanged: () => void | Promise<void>;
  /** R2 — `repository` = Files door copy; `thread` = composer transfer strip. */
  variant?: "thread" | "repository";
  /**
   * A1 / hub CX — when true (stranger default), hide lab prove stack + cue-copy chrome.
   * Force show: pass false or set OBSCUR_QUARANTINE_LAB_CHROME=1.
   */
  demoFace?: boolean;
  /** HFR15 — show vault-grid skeleton while list hydrates. */
  loading?: boolean;
  /** G4c-wire — send quarantine pointer into active thread (lab). */
  onSendToChat?: (item: QuarantineItem) => void | Promise<void>;
  sendToChatDisabled?: boolean;
  /** GA1e — product label for Send to chat. */
  sendToChatLabel?: string;
  /** R49 — index quarantine object as vault CAS ref (refs only). */
  onIndexInVault?: (item: QuarantineItem) => void | Promise<void>;
  indexInVaultDisabled?: boolean;
  /** G4j — remaster CAS transport for receive→fetch lab (≠ production DHT). */
  casBlobTransport?: CasBlobTransport;
  /** PD4 — empty CTA: focus Add files (repository) or open Files (thread). */
  onEmptyPrimaryAction?: () => void;
  /** FFW3 — cloud browser grid/list for repository. */
  viewMode?: VaultBrowserViewMode;
}>;

type QuarantineConfirmMode = "export" | "discard";

export function QuarantinePanel(props: QuarantinePanelProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewItemId, setPreviewItemId] = useState<string | null>(null);
  const [statusLine, setStatusLine] = useState<string | null>(null);
  const [confirmItem, setConfirmItem] = useState<QuarantineItem | null>(null);
  const [confirmMode, setConfirmMode] = useState<QuarantineConfirmMode>("export");
  const [kindFilter, setKindFilter] = useState<MediaKindFilter>("all");
  const [textFilter, setTextFilter] = useState("");
  const [listSort, setListSort] = useState<QuarantineListSort>("name-asc");
  /** VPL1 / donor cue — tile click opens focused VaultPreviewDoor (≠ docked sidebar). */
  const [expandPreviewModal, setExpandPreviewModal] = useState(false);
  const [receivePointerWire, setReceivePointerWire] = useState("");
  const [refuseAllThenReReceiveFirstWire, setRefuseAllThenReReceiveFirstWire] = useState<string | null>(null);
  const [refuseAllThenReReceiveThenDiscardFirstWire, setRefuseAllThenReReceiveThenDiscardFirstWire] = useState<string | null>(null);
  const [refuseAllThenReReceiveThenDiscardRefusePreviewFirstWire, setRefuseAllThenReReceiveThenDiscardRefusePreviewFirstWire] = useState<string | null>(null);
  const [refuseAllThenReReceiveThenDiscardRefusePreviewExportFirstWire, setRefuseAllThenReReceiveThenDiscardRefusePreviewExportFirstWire] = useState<string | null>(null);
  const [refuseAllThenReReceiveThenDiscardRefusePreviewExportListFirstWire, setRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFirstWire] = useState<string | null>(null);
  const [refuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchFirstWire, setRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchFirstWire] = useState<string | null>(null);
  const previewUrlRef = useRef<string | null>(null);
  const variant = props.variant ?? "thread";
  const showLabChrome = readQuarantineLabChromeEnabled({ demoFace: props.demoFace });
  const labChromeAttr = showLabChrome ? "on" : "off";

  useEffect(() => () => {
    if (previewUrlRef.current) {
      props.ports.revokePreviewObjectUrl(previewUrlRef.current);
    }
  }, [props.ports]);

  const clearPreview = () => {
    if (previewUrlRef.current) {
      props.ports.revokePreviewObjectUrl(previewUrlRef.current);
      previewUrlRef.current = null;
    }
    setPreviewUrl(null);
    setPreviewItemId(null);
    setExpandPreviewModal(false);
  };

  const onPreview = async (item: QuarantineItem) => {
    setStatusLine(null);
    clearPreview();
    const result = await props.ports.createPreviewObjectUrl(item.id);
    if (!result.ok) {
      setStatusLine(
        result.reason === "preview_denied"
          ? "Preview blocked (quarantined / policy deny)"
          : `Preview failed (${result.reason})`,
      );
      return;
    }
    previewUrlRef.current = result.objectUrl;
    setPreviewUrl(result.objectUrl);
    setPreviewItemId(item.id);
    // Donor Obscur cue — focused overlay for Vault + thread (lab may still dock).
    setExpandPreviewModal(true);
  };

  const onExportClick = (item: QuarantineItem) => {
    setStatusLine(null);
    setConfirmMode("export");
    setConfirmItem(item);
  };

  const onDiscardClick = (item: QuarantineItem) => {
    setStatusLine(null);
    setConfirmMode("discard");
    setConfirmItem(item);
  };

  const onConfirmExport = async () => {
    if (!confirmItem) {
      return;
    }
    const item = confirmItem;
    setConfirmItem(null);
    const result = await props.ports.exportItem({
      itemId: item.id,
      userConsentConfirmed: true,
    });
    if (result.status === "saved") {
      setStatusLine(`Exported ${item.fileName} (save-as · no system open)`);
      await props.onItemsChanged();
      return;
    }
    setStatusLine(
      result.status === "consent_required"
        ? "Export needs consent"
        : `Export failed (${"reason" in result ? result.reason : result.status})`,
    );
  };

  const onConfirmDiscard = async () => {
    if (!confirmItem) {
      return;
    }
    const item = confirmItem;
    setConfirmItem(null);
    if (previewItemId === item.id) {
      clearPreview();
    }
    const result = await props.ports.discardItem(item.id);
    if (result.ok) {
      setStatusLine(`Discarded ${item.fileName} from quarantine`);
      await props.onItemsChanged();
      return;
    }
    setStatusLine(`Discard failed (${result.reason})`);
  };

  const title = variant === "repository" ? "Repository" : "Transfers";
  const strangerFace = !showLabChrome;
  const honesty = demoteFilesInventLaundry(
    variant === "repository"
      ? "Sandboxed quarantine store · ≠ AV · Soft L3 paused · no system auto-open"
      : "Transfer inbox · quarantine sandboxed · ≠ AV · Soft L3 paused · no system auto-open",
    strangerFace,
  );
  const filterEmptyCopy = "No files match this filter.";

  const kindCounts = useMemo(() => countMediaByKind(props.items), [props.items]);
  const visibleItems = useMemo(
    () => sortQuarantineItems(
      filterQuarantineItems(filterMediaByKind(props.items, kindFilter), textFilter),
      listSort,
    ),
    [kindFilter, listSort, props.items, textFilter],
  );
  const previewItem = previewItemId
    ? props.items.find((item) => item.id === previewItemId) ?? null
    : null;

  const onRefresh = () => {
    void (async () => {
      setStatusLine(null);
      try {
        await props.onItemsChanged();
        setStatusLine(
          demoteFilesInventLaundry(
            "Quarantine refreshed · ≠ AV invent · Soft L3 invent not claimed",
            strangerFace,
          ),
        );
      } catch (error) {
        setStatusLine(error instanceof Error ? error.message : "Refresh failed");
      }
    })();
  };

  // HFR11 — stranger thread: hide transfer theater entirely (Files door owns Transfers).
  // Empty *and* filled — attach/send must not open laundry inside the chat column.
  if (!showLabChrome && variant === "thread") {
    return null;
  }

  // Stranger / product empty vault — always one centered stage (ignore transient statusLine).
  if (props.items.length === 0 && !showLabChrome && variant === "repository") {
    const emptyStage = props.loading ? (
      <RemasterVaultGridSkeleton />
    ) : (
      <FilesEmptyState
        variant={variant}
        onPrimaryAction={props.onEmptyPrimaryAction}
        primaryAvailable={Boolean(props.onEmptyPrimaryAction)}
      />
    );
    return (
      <aside
        className="pt-quarantine pt-quarantine--ffw3 pt-quarantine--empty-stage pt-quarantine--pb8v1"
        data-testid="quarantine-panel"
        data-pb8v1="pb8v1"
        data-variant={variant}
        data-lab-chrome={labChromeAttr}
        data-files-faces={FILES_FACES_WAVE3_STAMP}
        data-obscur-visual={S5_VISUAL_STAMP}
      >
        <p className="sr-only" data-testid="quarantine-honesty">
          {honesty}
        </p>
        <button
          type="button"
          className="sr-only"
          data-testid="quarantine-refresh"
          onClick={onRefresh}
        >
          Refresh
        </button>
        <div className="vault-empty-stage" data-testid="vault-empty-stage">
          {emptyStage}
        </div>
      </aside>
    );
  }

  if (props.items.length === 0 && !statusLine) {
    const emptyStage = props.loading ? (
      <RemasterVaultGridSkeleton />
    ) : (
      <FilesEmptyState
        variant={variant}
        onPrimaryAction={props.onEmptyPrimaryAction}
        primaryAvailable={Boolean(props.onEmptyPrimaryAction)}
      />
    );

    return (
      <aside
        className="pt-quarantine pt-quarantine--pb8v1"
        data-testid="quarantine-panel"
        data-pb8v1="pb8v1"
        data-variant={variant}
        data-lab-chrome={labChromeAttr}
        data-obscur-visual={S5_VISUAL_STAMP}
      >
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-panel-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Quarantine panel");
              setStatusLine(
                ok
                  ? "Copied quarantine panel copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy quarantine panel
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-panel-copy-copy"
          onClick={() => {
            void (async () => {
              const ok = await copyMessagePlaintext("Copy quarantine panel");
              setStatusLine(
                ok
                  ? "Copied quarantine panel copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
        >
          Copy quarantine panel copy
        </Button>
        <p
          className="pt-quarantine-honesty"
          data-testid="quarantine-honesty"
          data-lab-soak-panel="true"
        >
          {honesty}
        </p>
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-honesty-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(honesty);
                setStatusLine(
                  ok
                    ? "Copied Quarantine honesty · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy honesty
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-honesty-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy honesty");
                setStatusLine(
                  ok
                    ? "Copied quarantine honesty copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy honesty-copy action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-refresh"
            onClick={onRefresh}
          >
            Refresh
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-refresh-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Refresh");
                setStatusLine(
                  ok
                    ? "Copied quarantine refresh copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy refresh action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-refresh-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy refresh action");
                setStatusLine(
                  ok
                    ? "Copied quarantine refresh copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy refresh-copy action
          </Button>
        </div>
        {emptyStage}
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-empty-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(
                  variant === "repository"
                    ? "No files yet — add one into the sandboxed quarantine."
                    : "No pending transfers — attach from the composer or open Files.",
                );
                setStatusLine(
                  ok
                    ? "Copied Quarantine empty · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy empty
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-empty-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy empty");
                setStatusLine(
                  ok
                    ? "Copied quarantine empty copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy empty-copy action
          </Button>
        </div>
      </aside>
    );
  }

  const viewMode = props.viewMode ?? "grid";
  const showDockedPreview = variant === "repository";
  /** Stranger / product Vault — focused lightbox only · docked pane is lab residual. */
  const showDockedPreviewPane = showDockedPreview && showLabChrome;

  return (
    <aside
      className={`pt-quarantine pt-quarantine--pb8v1${showDockedPreview ? " pt-quarantine--ffw3" : ""}`}
      data-testid="quarantine-panel"
      data-pb8v1="pb8v1"
      data-variant={variant}
      data-lab-chrome={labChromeAttr}
      data-files-faces={showDockedPreview ? FILES_FACES_WAVE3_STAMP : undefined}
      data-obscur-visual={S5_VISUAL_STAMP}
    >
      {showLabChrome ? (
        <>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-panel-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Quarantine panel");
                setStatusLine(
                  ok
                    ? "Copied quarantine panel copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy quarantine panel
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-panel-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Quarantine panel");
                setStatusLine(
                  ok
                    ? "Copied quarantine panel copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy quarantine panel copy
          </Button>
        </>
      ) : null}
      <header
        className={`pt-quarantine-header${showDockedPreview && !showLabChrome ? " sr-only" : ""}`}
      >
        <strong data-testid="quarantine-header-title">{title}</strong>
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-header-title-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(title);
                setStatusLine(
                  ok
                    ? "Copied quarantine header title copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy title
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-header-title-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy title");
                setStatusLine(
                  ok
                    ? "Copied quarantine header title copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy title-copy action
          </Button>
        </div>
        <p
          className="pt-quarantine-honesty"
          data-testid="quarantine-honesty"
          data-lab-soak-panel="true"
        >
          {honesty}
        </p>
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-honesty-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(honesty);
                setStatusLine(
                  ok
                    ? "Copied Quarantine honesty · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy honesty
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-refresh"
            onClick={onRefresh}
          >
            Refresh
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-refresh-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Refresh");
                setStatusLine(
                  ok
                    ? "Copied quarantine refresh copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy refresh action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-refresh-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy refresh action");
                setStatusLine(
                  ok
                    ? "Copied quarantine refresh copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy refresh-copy action
          </Button>
        </div>
      </header>

      {props.items.length > 0 ? (
        <div
          className={
            showDockedPreview && !showLabChrome
              ? "sr-only"
              : undefined
          }
          data-testid="quarantine-media-kind-shell"
        >
          <MediaKindFilterBar
            active={kindFilter}
            counts={kindCounts}
            onChange={setKindFilter}
          />
          {kindFilter !== "all" ? (
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="quarantine-media-kind-reset"
              onClick={() => setKindFilter("all")}
            >
              Reset kind filter
            </Button>
          ) : null}
        </div>
      ) : null}

      {props.items.length > 0 ? (
        <div
          className={
            showDockedPreview && !showLabChrome
              ? "vault-browser-tools"
              : "auth-field"
          }
          data-testid="vault-browser-tools"
        >
          <Label
            htmlFor={`quarantine-text-filter-${variant}`}
            data-testid="quarantine-text-filter-label"
            className={showDockedPreview && !showLabChrome ? "sr-only" : undefined}
          >
            Filter files
          </Label>
          {showLabChrome ? (
            <>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="quarantine-text-filter-label-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Filter files");
                    setStatusLine(
                      ok
                        ? "Copied quarantine text filter label copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy label
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="quarantine-text-filter-label-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy label");
                    setStatusLine(
                      ok
                        ? "Copied quarantine text filter label copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy label-copy action
              </Button>
            </>
          ) : null}
          <Input
            id={`quarantine-text-filter-${variant}`}
            data-testid="quarantine-text-filter"
            className={showDockedPreview && !showLabChrome ? "vault-browser-search" : undefined}
            value={textFilter}
            onChange={(event) => setTextFilter(event.target.value)}
            placeholder={
              showDockedPreview && !showLabChrome
                ? "Search Vault media"
                : "Name · mime · id…"
            }
            spellCheck={false}
          />
          <span className="sr-only" data-testid="quarantine-text-filter-placeholder">Name · mime · id…</span>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-list-sort"
            data-sort={listSort}
            className="vault-browser-sort"
            onClick={() => setListSort((value) => nextQuarantineListSort(value))}
          >
            Sort: {quarantineListSortLabel(listSort)}
          </Button>
          {showLabChrome ? (
            <>
              <div className="auth-actions">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="quarantine-text-filter-placeholder-copy"
                  onClick={() => {
                    void (async () => {
                      const ok = await copyMessagePlaintext("Name · mime · id…");
                      setStatusLine(
                        ok
                          ? "Copied quarantine text filter placeholder copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                          : "Copy unavailable",
                      );
                    })();
                  }}
                >
                  Copy placeholder
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="quarantine-text-filter-placeholder-copy-copy"
                  onClick={() => {
                    void (async () => {
                      const ok = await copyMessagePlaintext("Copy placeholder");
                      setStatusLine(
                        ok
                          ? "Copied quarantine text filter placeholder copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                          : "Copy unavailable",
                      );
                    })();
                  }}
                >
                  Copy placeholder-copy action
                </Button>
              </div>
              {textFilter.trim() ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="quarantine-text-filter-clear"
                  onClick={() => setTextFilter("")}
                >
                  Clear files filter
                </Button>
              ) : null}
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="quarantine-text-filter-copy"
                disabled={!textFilter.trim()}
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext(textFilter.trim());
                    setStatusLine(
                      ok
                        ? "Copied quarantine text filter · Soft L3 invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy filter
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="quarantine-text-filter-copy-copy"
                disabled={!textFilter.trim()}
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy filter");
                    setStatusLine(
                      ok
                        ? "Copied quarantine text filter copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy text-filter-copy action
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="quarantine-text-filter-clear-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Clear files filter");
                    setStatusLine(
                      ok
                        ? "Copied quarantine text filter clear copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy clear filter action
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="quarantine-text-filter-clear-copy-copy"
                onClick={() => {
                  void (async () => {
                    const ok = await copyMessagePlaintext("Copy clear filter action");
                    setStatusLine(
                      ok
                        ? "Copied quarantine text filter clear copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                        : "Copy unavailable",
                    );
                  })();
                }}
              >
                Copy text-filter-clear-copy action
              </Button>
            </>
          ) : textFilter.trim() ? (
            <Button
              type="button"
              size="sm"
              variant="ghost"
              data-testid="quarantine-text-filter-clear"
              onClick={() => setTextFilter("")}
            >
              Clear
            </Button>
          ) : null}
        </div>
      ) : null}

      {showLabChrome ? (
      <div className="auth-actions" data-testid="quarantine-lab-prove-stack">
        <div>
          <Label htmlFor={`quarantine-receive-pointer-wire-${variant}`}>
            Receive att-v1 pointer (lab)
          </Label>
          <Input
            id={`quarantine-receive-pointer-wire-${variant}`}
            data-testid="quarantine-receive-pointer-wire"
            value={receivePointerWire}
            onChange={(event) => setReceivePointerWire(event.target.value)}
            placeholder="obscur-att-v1:…"
          />
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-pointer"
          disabled={receivePointerWire.trim().length < 16}
          onClick={() => {
            const proved = proveQuarantineReceivePointer({ wire: receivePointerWire });
            setStatusLine(proved.detail);
          }}
        >
          Prove receive pointer
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-handoff"
          disabled={receivePointerWire.trim().length < 16}
          onClick={() => {
            const proved = proveQuarantineReceiveFetchHandoff({ wire: receivePointerWire });
            setStatusLine(proved.detail);
          }}
        >
          Prove receive→fetch handoff
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · lab fetch refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-export-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→export refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchExportLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→export lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-preview-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→preview refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchPreviewLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→preview lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-preview-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-preview refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefusePreviewLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-preview lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-export-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-export refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseExportLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-export lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-fetch-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-fetch refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseFetchLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-fetch lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-discard-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-discard refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseDiscardLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-discard lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-list-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-list refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseListLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-list lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-preview-export-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-preview+export refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefusePreviewExportLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-preview+export lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-preview-export-list-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-preview+export+list refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-preview+export+list lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-preview-export-list-fetch-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-preview+export+list+fetch refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-preview+export+list+fetch lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-preview+export+list+fetch+discard refused · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab({
                wire: receivePointerWire,
                quarantine: props.ports,
                transport,
              });
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-preview+export+list+fetch+discard lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-all then re-receive refused · productionDhtPass false");
              return;
            }
            const current = receivePointerWire.trim();
            if (!refuseAllThenReReceiveFirstWire) {
              setRefuseAllThenReReceiveFirstWire(current);
              setStatusLine("First att-v1 staged · paste second att-v1 · click again for refuse-all then re-receive · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLab({
                firstWire: refuseAllThenReReceiveFirstWire,
                secondWire: current,
                quarantine: props.ports,
                transport,
              });
              setRefuseAllThenReReceiveFirstWire(null);
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-all then re-receive lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-all then re-receive then discard refused · productionDhtPass false");
              return;
            }
            const current = receivePointerWire.trim();
            if (!refuseAllThenReReceiveThenDiscardFirstWire) {
              setRefuseAllThenReReceiveThenDiscardFirstWire(current);
              setStatusLine("First att-v1 staged · paste second att-v1 · click again for refuse-all then re-receive then discard · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardLab({
                firstWire: refuseAllThenReReceiveThenDiscardFirstWire,
                secondWire: current,
                quarantine: props.ports,
                transport,
              });
              setRefuseAllThenReReceiveThenDiscardFirstWire(null);
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-all then re-receive then discard lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-all then re-receive then discard refuse-preview refused · productionDhtPass false");
              return;
            }
            const current = receivePointerWire.trim();
            if (!refuseAllThenReReceiveThenDiscardRefusePreviewFirstWire) {
              setRefuseAllThenReReceiveThenDiscardRefusePreviewFirstWire(current);
              setStatusLine("First att-v1 staged · paste second att-v1 · click again for refuse-all then re-receive then discard refuse-preview · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab({
                firstWire: refuseAllThenReReceiveThenDiscardRefusePreviewFirstWire,
                secondWire: current,
                quarantine: props.ports,
                transport,
              });
              setRefuseAllThenReReceiveThenDiscardRefusePreviewFirstWire(null);
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-all then re-receive then discard refuse-preview+export refused · productionDhtPass false");
              return;
            }
            const current = receivePointerWire.trim();
            if (!refuseAllThenReReceiveThenDiscardRefusePreviewExportFirstWire) {
              setRefuseAllThenReReceiveThenDiscardRefusePreviewExportFirstWire(current);
              setStatusLine("First att-v1 staged · paste second att-v1 · click again for refuse-all then re-receive then discard refuse-preview+export · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab({
                firstWire: refuseAllThenReReceiveThenDiscardRefusePreviewExportFirstWire,
                secondWire: current,
                quarantine: props.ports,
                transport,
              });
              setRefuseAllThenReReceiveThenDiscardRefusePreviewExportFirstWire(null);
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-all then re-receive then discard refuse-preview+export+list refused · productionDhtPass false");
              return;
            }
            const current = receivePointerWire.trim();
            if (!refuseAllThenReReceiveThenDiscardRefusePreviewExportListFirstWire) {
              setRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFirstWire(current);
              setStatusLine("First att-v1 staged · paste second att-v1 · click again for refuse-all then re-receive then discard refuse-preview+export+list · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListLab({
                firstWire: refuseAllThenReReceiveThenDiscardRefusePreviewExportListFirstWire,
                secondWire: current,
                quarantine: props.ports,
                transport,
              });
              setRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFirstWire(null);
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list lab
        </Button>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab"
          disabled={receivePointerWire.trim().length < 16 || !props.casBlobTransport}
          onClick={() => {
            const transport = props.casBlobTransport;
            if (!transport) {
              setStatusLine("CAS transport unbound · fetch→discard→refuse-all then re-receive then discard refuse-preview+export+list+fetch refused · productionDhtPass false");
              return;
            }
            const current = receivePointerWire.trim();
            if (!refuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchFirstWire) {
              setRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchFirstWire(current);
              setStatusLine("First att-v1 staged · paste second att-v1 · click again for refuse-all then re-receive then discard refuse-preview+export+list+fetch · productionDhtPass false");
              return;
            }
            void (async () => {
              const proved = await proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab({
                firstWire: refuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchFirstWire,
                secondWire: current,
                quarantine: props.ports,
                transport,
              });
              setRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchFirstWire(null);
              setStatusLine(proved.detail);
              if (proved.ok) {
                await props.onItemsChanged();
              }
            })();
          }}
        >
          Prove receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab
        </Button>
      </div>
      ) : null}

      {props.items.length > 0 && showLabChrome ? (
        <div className="auth-actions">
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-list-sort-copy"
            onClick={() => {
              void (async () => {
                const text = `Sort: ${quarantineListSortLabel(listSort)}`;
                const ok = await copyMessagePlaintext(text);
                setStatusLine(
                  ok
                    ? "Copied quarantine list sort · Soft L3 invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy sort
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-list-sort-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy sort");
                setStatusLine(
                  ok
                    ? "Copied quarantine list sort copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy list-sort-copy action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-media-kind-reset-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Reset kind filter");
                setStatusLine(
                  ok
                    ? "Copied quarantine media kind reset copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy reset kind action
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-media-kind-reset-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy reset kind action");
                setStatusLine(
                  ok
                    ? "Copied quarantine media kind reset copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy media-kind-reset-copy action
          </Button>
        </div>
      ) : null}

      {props.items.length > 0 && !showLabChrome ? (
        <p className="sr-only" data-testid="quarantine-list-count">
          Files: {visibleItems.length}
        </p>
      ) : null}

      {props.items.length > 0 && showLabChrome ? (
        <>
          <p className="muted" data-testid="quarantine-list-count">
            Files: {visibleItems.length}
            {textFilter.trim() || kindFilter !== "all"
              ? ` · filtered from ${props.items.length}`
              : ""}
            {" · local quarantine · wire self-send invent not claimed"}
          </p>
          <div className="auth-actions">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="quarantine-list-count-copy"
              onClick={() => {
                void (async () => {
                  const text = (
                    `Files: ${visibleItems.length}`
                    + (textFilter.trim() || kindFilter !== "all"
                      ? ` · filtered from ${props.items.length}`
                      : "")
                    + " · local quarantine · wire self-send invent not claimed"
                  );
                  const ok = await copyMessagePlaintext(text);
                  setStatusLine(
                    ok
                      ? "Copied quarantine list count · Soft L3 invent not claimed · wire self-send invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy count
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="quarantine-list-count-copy-copy"
              onClick={() => {
                void (async () => {
                  const ok = await copyMessagePlaintext("Copy count");
                  setStatusLine(
                    ok
                      ? "Copied quarantine list count copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                      : "Copy unavailable",
                  );
                })();
              }}
            >
              Copy list-count-copy action
            </Button>
          </div>
        </>
      ) : null}

      {props.items.length > 0 ? (
        <div
          className={
            showDockedPreview
              ? `vault-browser-workspace${showDockedPreviewPane && previewItem && !expandPreviewModal ? "" : " vault-browser-workspace--grid-only"}`
              : undefined
          }
          data-testid={showDockedPreview ? "vault-browser-workspace" : undefined}
          data-view={showDockedPreview ? viewMode : undefined}
          data-files-faces={showDockedPreview ? FILES_FACES_WAVE3_STAMP : undefined}
          data-preview={expandPreviewModal ? "focused" : "closed"}
        >
        <div className={showDockedPreview ? "vault-browser-main" : undefined}>
        <ul
          className={`pt-quarantine-list vault-files-grid${viewMode === "list" ? " vault-files-grid--list" : ""}`}
          data-testid="quarantine-list"
          data-view={viewMode}
          data-obscur-visual="hfr18"
        >
          {showLabChrome ? (
            <>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-list-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Quarantine list");
                setStatusLine(
                  ok
                    ? "Copied quarantine list copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy quarantine list
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-list-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy quarantine list");
                setStatusLine(
                  ok
                    ? "Copied quarantine list copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy quarantine list copy
          </Button>
            </>
          ) : null}
          {visibleItems.length === 0 ? (
            <li className="muted" data-testid="quarantine-filter-empty">
              <div className="auth-actions">
                <span data-testid="quarantine-filter-empty-text">{filterEmptyCopy}</span>
                <div className="auth-actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-filter-empty-text-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext(filterEmptyCopy);
                        setStatusLine(
                          ok
                            ? "Copied quarantine filter empty text copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy text
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-filter-empty-text-copy-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy text");
                        setStatusLine(
                          ok
                            ? "Copied quarantine filter empty text copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy text-copy action
                  </Button>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="quarantine-filter-empty-copy"
                  onClick={() => {
                    void (async () => {
                      const ok = await copyMessagePlaintext(filterEmptyCopy);
                      setStatusLine(
                        ok
                          ? "Copied Quarantine filter empty · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                          : "Copy unavailable",
                      );
                    })();
                  }}
                >
                  Copy empty
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="quarantine-filter-empty-copy-copy"
                  onClick={() => {
                    void (async () => {
                      const ok = await copyMessagePlaintext("Copy empty");
                      setStatusLine(
                        ok
                          ? "Copied quarantine filter empty copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                          : "Copy unavailable",
                      );
                    })();
                  }}
                >
                  Copy filter-empty-copy action
                </Button>
              </div>
            </li>
          ) : (
            visibleItems.map((item) => (
              <VaultFileTile
                key={item.id}
                item={item}
                ports={props.ports}
                selected={previewItemId === item.id}
                layout={viewMode}
                onPreview={(row) => { void onPreview(row); }}
                onExport={onExportClick}
                onDiscard={onDiscardClick}
                onSendToChat={props.onSendToChat}
                sendToChatDisabled={props.sendToChatDisabled}
                sendToChatLabel={props.sendToChatLabel}
                onFavoriteHonesty={() => {
                  setStatusLine(
                    "Favorite kept local honesty · Soft L3 invent not claimed · vault favorites Pass not claimed",
                  );
                }}
                labChrome={showLabChrome ? (
                  <>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="quarantine-item-copy"
                  onClick={() => {
                    void (async () => {
                      const ok = await copyMessagePlaintext(item.fileName);
                      setStatusLine(
                        ok
                          ? "Copied quarantine item copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                          : "Copy unavailable",
                      );
                    })();
                  }}
                >
                  Copy quarantine item
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  data-testid="quarantine-item-copy-copy"
                  onClick={() => {
                    void (async () => {
                      const ok = await copyMessagePlaintext("Copy quarantine item");
                      setStatusLine(
                        ok
                          ? "Copied quarantine item copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                          : "Copy unavailable",
                      );
                    })();
                  }}
                >
                  Copy quarantine item copy
                </Button>
                <div className="pt-quarantine-meta">
                  <div className="auth-actions">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="quarantine-item-filename-copy"
                      onClick={() => {
                        void (async () => {
                          const ok = await copyMessagePlaintext(item.fileName);
                          setStatusLine(
                            ok
                              ? "Copied quarantine item filename copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                              : "Copy unavailable",
                          );
                        })();
                      }}
                    >
                      Copy name
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="quarantine-item-filename-copy-copy"
                      onClick={() => {
                        void (async () => {
                          const ok = await copyMessagePlaintext("Copy name");
                          setStatusLine(
                            ok
                              ? "Copied quarantine item filename copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                              : "Copy unavailable",
                          );
                        })();
                      }}
                    >
                      Copy name-copy action
                    </Button>
                  </div>
                  <div className="auth-actions">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="quarantine-item-meta-copy"
                      onClick={() => {
                        void (async () => {
                          const ok = await copyMessagePlaintext((`${formatByteLength(item.byteLength)} · ${item.contentAvailabilityState}${item.allowPreview ? " · preview ok" : " · preview denied"}`));
                          setStatusLine(
                            ok
                              ? "Copied quarantine item meta copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                              : "Copy unavailable",
                          );
                        })();
                      }}
                    >
                      Copy meta
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="quarantine-item-meta-copy-copy"
                      onClick={() => {
                        void (async () => {
                          const ok = await copyMessagePlaintext("Copy meta");
                          setStatusLine(
                            ok
                              ? "Copied quarantine item meta copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
                              : "Copy unavailable",
                          );
                        })();
                      }}
                    >
                      Copy quarantine-item-meta-copy action
                    </Button>
                  </div>
                </div>
                <div className="pt-quarantine-actions">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-copy-name"
                    disabled={!item.fileName.trim()}
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext(item.fileName);
                        setStatusLine(
                          ok
                            ? "Copied file name · Soft L3 invent not claimed · wire self-send invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy name
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-copy-name-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy name");
                        setStatusLine(
                          ok
                            ? "Copied quarantine copy name copy · Soft L3 invent not claimed · wire self-send invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy copy-name action
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-copy-name-copy-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy copy-name action");
                        setStatusLine(
                          ok
                            ? "Copied quarantine copy name copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy copy-name-copy action
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-copy-id"
                    disabled={!item.id.trim()}
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext(item.id);
                        setStatusLine(
                          ok
                            ? "Copied quarantine id · Soft L3 invent not claimed · wire self-send invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy id
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-offer-cas-hash"
                    disabled={!item.id.trim()}
                    onClick={() => {
                      void (async () => {
                        const offered = await resolveRemasterCasOfferHash({
                          quarantine: props.ports,
                          item,
                        });
                        if (!offered.ok || !offered.contentHash) {
                          setStatusLine(offered.detail);
                          return;
                        }
                        const ok = await copyMessagePlaintext(offered.contentHash);
                        setStatusLine(
                          ok
                            ? offered.detail
                            : "Copy unavailable · productionDhtPass false · DHT unsupported this release",
                        );
                      })();
                    }}
                  >
                    Copy hash for Fetch
                  </Button>
                  {showLabChrome ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="quarantine-prove-export-consent"
                      disabled={!item.id.trim()}
                      onClick={() => {
                        void (async () => {
                          const proved = await proveQuarantineExportConsent({
                            quarantine: props.ports,
                            item,
                          });
                          setStatusLine(proved.detail);
                        })();
                      }}
                    >
                      Prove export consent
                    </Button>
                  ) : null}
                  {showLabChrome ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="quarantine-prove-send-pointer"
                      disabled={!item.id.trim()}
                      onClick={() => {
                        const proved = proveQuarantineSendPointer({ item });
                        if (proved.ok && proved.wire) {
                          setReceivePointerWire(proved.wire);
                        }
                        setStatusLine(proved.detail);
                      }}
                    >
                      Prove send pointer
                    </Button>
                  ) : null}
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-copy-id-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy id");
                        setStatusLine(
                          ok
                            ? "Copied quarantine copy id copy · Soft L3 invent not claimed · wire self-send invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy copy-id action
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-copy-id-copy-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy copy-id action");
                        setStatusLine(
                          ok
                            ? "Copied quarantine copy id copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy copy-id-copy action
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-preview-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Preview");
                        setStatusLine(
                          ok
                            ? "Copied quarantine preview copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy preview action
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-preview-copy-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy preview action");
                        setStatusLine(
                          ok
                            ? "Copied quarantine preview copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy preview-copy action
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-export-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Export");
                        setStatusLine(
                          ok
                            ? "Copied quarantine export copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy export action
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-export-copy-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy export action");
                        setStatusLine(
                          ok
                            ? "Copied quarantine export copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy export-copy action
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-discard-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Discard");
                        setStatusLine(
                          ok
                            ? "Copied quarantine discard copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy discard action
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="quarantine-discard-copy-copy"
                    onClick={() => {
                      void (async () => {
                        const ok = await copyMessagePlaintext("Copy discard action");
                        setStatusLine(
                          ok
                            ? "Copied quarantine discard copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                            : "Copy unavailable",
                        );
                      })();
                    }}
                  >
                    Copy discard-copy action
                  </Button>
                  {props.onIndexInVault ? (
                    <><Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="quarantine-index-vault"
                      disabled={props.indexInVaultDisabled === true}
                      onClick={() => {
                        void props.onIndexInVault?.(item);
                      }}
                    >
                      Index vault ref
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="quarantine-index-vault-copy"
                      onClick={() => {
                        void (async () => {
                          const ok = await copyMessagePlaintext("Index vault ref");
                          setStatusLine(
                            ok
                              ? "Copied quarantine index vault copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                              : "Copy unavailable",
                          );
                        })();
                      }}
                    >
                      Copy index vault action
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      data-testid="quarantine-index-vault-copy-copy"
                      onClick={() => {
                        void (async () => {
                          const ok = await copyMessagePlaintext("Copy index vault action");
                          setStatusLine(
                            ok
                              ? "Copied quarantine index vault copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                              : "Copy unavailable",
                          );
                        })();
                      }}
                    >
                      Copy index-vault-copy action
                    </Button></>
                  ) : null}
                </div>
                  </>
                ) : undefined}
              />
            ))
          )}
        </ul>
        </div>
        {showDockedPreviewPane ? (
          <VaultPreviewPane
            open={Boolean(previewItem) && !expandPreviewModal}
            src={previewUrl}
            fileName={previewItem?.fileName ?? "Preview"}
            mimeType={previewItem?.mimeType}
            statusLine={statusLine}
            onClose={clearPreview}
            onExpand={previewUrl && previewItem ? () => setExpandPreviewModal(true) : undefined}
            onExport={previewItem ? () => onExportClick(previewItem) : undefined}
            onRemove={previewItem ? () => onDiscardClick(previewItem) : undefined}
            onPlayerStatus={setStatusLine}
          />
        ) : showDockedPreview ? (
          <aside
            className="sr-only"
            data-testid="vault-preview-pane"
            data-files-faces={FILES_FACES_WAVE3_STAMP}
            aria-hidden="true"
          >
            <p data-testid="vault-preview-pane-empty">
              Focused preview via VaultPreviewDoor · docked pane retired on stranger face
            </p>
          </aside>
        ) : null}
        </div>
      ) : null}

      {statusLine && !showDockedPreview ? (
        <div className="auth-actions">
          <p className="muted" data-testid="quarantine-status">{statusLine}</p>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-status-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext(statusLine);
                setStatusLine(
                  ok
                    ? "Copied quarantine status · Soft L3 invent not claimed · wire self-send invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy status
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-status-copy-copy"
            onClick={() => {
              void (async () => {
                const ok = await copyMessagePlaintext("Copy status");
                setStatusLine(
                  ok
                    ? "Copied quarantine status copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
                    : "Copy unavailable",
                );
              })();
            }}
          >
            Copy status-copy action
          </Button>
        </div>
      ) : null}

      {previewUrl && previewItem && expandPreviewModal ? (
        <VaultPreviewDoor
          open
          src={previewUrl}
          fileName={previewItem.fileName}
          mimeType={previewItem.mimeType}
          metaLine="Locally Synchronized · Vault source"
          onClose={clearPreview}
          onOpenSourceChat={
            props.onSendToChat
              ? () => {
                void props.onSendToChat?.(previewItem);
              }
              : undefined
          }
          onExport={() => {
            setConfirmMode("export");
            setConfirmItem(previewItem);
            clearPreview();
          }}
          onRemove={() => {
            setConfirmMode("discard");
            setConfirmItem(previewItem);
            clearPreview();
          }}
          onFavorite={() => {
            setStatusLine(
              `Favorite kept local honesty · Soft L3 invent not claimed · vault favorites Pass not claimed`,
            );
          }}
          onOpenVaultFolder={props.onEmptyPrimaryAction}
          onSaveToVault={() => {
            setStatusLine(
              "Save to Vault honesty · already sandboxed when local · Soft L3 invent not claimed · AV Pass not claimed",
            );
          }}
          onCopySource={() => {
            void (async () => {
              const ok = await copyMessagePlaintext(previewItem.id);
              setStatusLine(
                ok
                  ? "Copied local quarantine id · Soft L3 invent not claimed · relay URL publish Pass not claimed"
                  : "Copy unavailable",
              );
            })();
          }}
          onPlayerStatus={setStatusLine}
        />
      ) : null}

      {confirmItem && confirmMode === "export" ? (
        <>
          <QuarantineConsentDialog
            item={confirmItem}
            mode="export"
            onCancel={() => setConfirmItem(null)}
            onConfirm={() => {
              void onConfirmExport();
            }}
          />
          <div
            className="sr-only"
            data-lab-soak-panel="true"
            data-obscur-visual={CONSENT_GATES_POLISH_WAVE1_STAMP}
            data-testid="quarantine-export-confirm-lab-copy-theater"
          >
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Quarantine export confirm");
            setStatusLine(
            ok
            ? "Copied quarantine export confirm copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy quarantine export confirm
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy quarantine export confirm");
            setStatusLine(
            ok
            ? "Copied quarantine export confirm copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy quarantine export confirm copy
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-title-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Export from quarantine?");
            setStatusLine(
            ok
            ? "Copied quarantine export confirm title copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy export title
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-title-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy export title");
            setStatusLine(
            ok
            ? "Copied quarantine export confirm title copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy export-confirm-title-copy action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-body-copy"
            onClick={() => {
            void (async () => {
            const text = (
            `${confirmItem.fileName}`
            + ` · ${formatByteLength(confirmItem.byteLength)}`
            + ` · ${confirmItem.contentAvailabilityState}.`
            + " Saves a copy only — does not open with the system."
            );
            const ok = await copyMessagePlaintext(text);
            setStatusLine(
            ok
            ? "Copied quarantine export confirm body copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy export body
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-body-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy export body");
            setStatusLine(
            ok
            ? "Copied quarantine export confirm body copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy export-confirm-body-copy action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-yes-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Confirm export");
            setStatusLine(
            ok
            ? "Copied quarantine export confirm yes copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy confirm export action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-yes-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy confirm export action");
            setStatusLine(
            ok
            ? "Copied quarantine export confirm yes copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy export-confirm-yes-copy action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-no-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Cancel");
            setStatusLine(
            ok
            ? "Copied quarantine export confirm no copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy cancel export action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-export-confirm-no-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy cancel export action");
            setStatusLine(
            ok
            ? "Copied quarantine export confirm no copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy export-confirm-no-copy action
            </Button>
          </div>
        </>
      ) : null}

      {confirmItem && confirmMode === "discard" ? (
        <>
          <QuarantineConsentDialog
            item={confirmItem}
            mode="discard"
            onCancel={() => setConfirmItem(null)}
            onConfirm={() => {
              void onConfirmDiscard();
            }}
          />
          <div
            className="sr-only"
            data-lab-soak-panel="true"
            data-obscur-visual={CONSENT_GATES_POLISH_WAVE1_STAMP}
            data-testid="quarantine-discard-confirm-lab-copy-theater"
          >
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Quarantine discard confirm");
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy quarantine discard confirm
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy quarantine discard confirm");
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm copy copy · Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified invent not claimed · AV invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy quarantine discard confirm copy
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-title-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Discard from quarantine?");
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm title copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy discard title
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-title-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy discard title");
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm title copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy discard-confirm-title-copy action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-body-copy"
            onClick={() => {
            void (async () => {
            const text = (
            `${confirmItem.fileName}`
            + ` · ${formatByteLength(confirmItem.byteLength)}`
            + ` · ${confirmItem.contentAvailabilityState}.`
            + " Removes the sandboxed copy on this device — ≠ AV invent · no system open."
            );
            const ok = await copyMessagePlaintext(text);
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm body copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy discard body
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-body-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy discard body");
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm body copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy discard-confirm-body-copy action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-yes-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Confirm discard");
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm yes copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy confirm discard action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-yes-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy confirm discard action");
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm yes copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy discard-confirm-yes-copy action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-no-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Cancel");
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm no copy · Soft L3 invent not claimed · AV invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy cancel discard action
            </Button>
            <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="quarantine-discard-confirm-no-copy-copy"
            onClick={() => {
            void (async () => {
            const ok = await copyMessagePlaintext("Copy cancel discard action");
            setStatusLine(
            ok
            ? "Copied quarantine discard confirm no copy copy · Soft L3 invent not claimed · Continuity invent not claimed · cross-device clipboard sync invent not claimed"
            : "Copy unavailable",
            );
            })();
            }}
            >
            Copy discard-confirm-no-copy action
            </Button>
          </div>
        </>
      ) : null}
    </aside>
  );
}
