import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { Input } from "@dweb/ui-kit/input";
import { Label } from "@dweb/ui-kit/label";
import {
  MediaGalleryOverlayView,
  hydrateMediaGalleryPreviews,
  mapQuarantineItemsToMediaGallery,
  type MediaGalleryItem,
} from "../donor";
import { QuarantinePanel, type QuarantineItem, type QuarantinePorts } from "../quarantine";
import { FileTransferHonestyPanel } from "../private-trust/FileTransferHonestyPanel";
import { fetchRemasterCasBlobByContentHash } from "../private-trust/remaster-cas-fetch-by-hash";
import type { RemasterFileTransferWire } from "../private-trust/remaster-file-transfer-wire";
import {
  HUMAN_FIRST_HFR18_GALLERY_SUBTITLE,
  HUMAN_FIRST_HFR18_GALLERY_TITLE,
  HUMAN_FIRST_HFR18_SECURE_UPLOAD,
  HUMAN_FIRST_HFR18_STAMP,
} from "../human-first-remaster-hfr18";
import { GA1E_STAMP } from "../ga1e-files-thread-attach";
import { useRemasterI18n } from "../i18n";
import { FILES_FACES_WAVE1_STAMP } from "../files-faces-wave1";
import {
  FILES_FACES_WAVE3_STAMP,
  type VaultBrowserViewMode,
} from "../files-faces-wave3";
import { FilesProductHeader } from "./FilesProductHeader";
import { FilesSummaryStrip } from "./FilesSummaryStrip";
import { filterVaultMediaIndexRows } from "./filter-vault-media-index";
import {
  nextVaultMediaIndexSort,
  sortVaultMediaIndexRows,
  vaultMediaIndexSortLabel,
  type VaultMediaIndexSort,
} from "./sort-vault-media-index";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import { RemasterStageLoading } from "../shell/RemasterStageLoading";
import { VaultChromeHeader } from "./VaultChromeHeader";
import { VaultPreviewDoor } from "./VaultPreviewDoor";
import { STRANGER_FIRST_IMPRESSION_WAVE2_STAMP } from "../stranger-first-impression-wave2";
import { STRANGER_FIRST_IMPRESSION_WAVE3_STAMP } from "../stranger-first-impression-wave3-files";
import {
  STRANGER_FIRST_IMPRESSION_WAVE14_STAMP,
  demoteFilesInventLaundry,
} from "../stranger-first-impression-wave14-product-i18n";
import { STRANGER_FIRST_IMPRESSION_WAVE15_GALLERY_EMPTY_PRODUCT } from "../stranger-first-impression-wave15-matrix";
import {
  classifyVaultMediaKind,
  countVaultMediaByKind,
  type VaultMediaKindFilter,
} from "./vault-media-kind";
import {
  buildCasVaultRemoteUrl,
  type VaultMediaIndexPorts,
  type VaultMediaIndexRow,
} from "./vault-media-index-ports";

/**
 * R2 / R23 / R47 / R49 / PD4 — Files / storage repository door
 * (quarantine + vault index + stranger empty CTAs + Fetch-by-hash).
 * ≠ AV · Soft L3 invent not claimed · production DHT unsupported · no PWA feature imports.
 */

export type StorageDoorProps = Readonly<{
  ports: QuarantinePorts;
  items: ReadonlyArray<QuarantineItem>;
  onItemsChanged: () => void | Promise<void>;
  /** A1 — stranger/product face; forwarded to QuarantinePanel lab chrome gate. */
  demoFace?: boolean;
  /** R23/R49 — kernel vault media index (list + upsert/delete refs). */
  vaultMediaIndexPorts?: VaultMediaIndexPorts;
  /** G4-core — remaster file-transfer wire honesty panel. */
  fileTransferWire?: RemasterFileTransferWire;
  /** R47 / G4c-wire — send quarantine pointer into active thread from Files door. */
  onSendToChat?: (item: QuarantineItem) => void | Promise<void>;
  sendToChatDisabled?: boolean;
}>;

export function StorageDoor(props: StorageDoorProps) {
  const { t } = useRemasterI18n();
  const strangerFace = props.demoFace === true;
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [busy, setBusy] = useState(false);
  const [status, setStatusRaw] = useState<string | null>(null);
  /** SFI14 — demote Soft L3 / AV invent laundry on stranger face. */
  const setStatus = useCallback((line: string | null) => {
    if (line === null) {
      setStatusRaw(null);
      return;
    }
    setStatusRaw(demoteFilesInventLaundry(line, strangerFace));
  }, [strangerFace]);
  const [fetchHash, setFetchHash] = useState("");
  const [vaultRows, setVaultRows] = useState<ReadonlyArray<VaultMediaIndexRow>>([]);
  const [vaultError, setVaultError] = useState<string | null>(null);
  const [vaultFilter, setVaultFilter] = useState("");
  const [vaultSort, setVaultSort] = useState<VaultMediaIndexSort>("name-asc");
  /** FFW1 — vault kind chip filter (image/video/audio/other/all). */
  const [vaultKind, setVaultKind] = useState<VaultMediaKindFilter>("all");
  const [vaultLocation, setVaultLocation] = useState<"all" | "local" | "remote" | "favorites" | "removed">("all");
  /** FFW3 — cloud browser grid/list. */
  const [vaultViewMode, setVaultViewMode] = useState<VaultBrowserViewMode>("grid");
  /** U2 / VMG1 — presentational media gallery overlay (quarantine browse). */
  const [mediaGalleryOpen, setMediaGalleryOpen] = useState(false);
  /** U3 — quarantine preview object URLs while gallery open · revoke on close. */
  const [galleryItems, setGalleryItems] = useState<ReadonlyArray<MediaGalleryItem>>(() => (
    mapQuarantineItemsToMediaGallery(props.items)
  ));
  /** VMG1 — gallery tile → vault preview stage (fresh object URL · revoke on close). */
  const [galleryVaultPreview, setGalleryVaultPreview] = useState<Readonly<{
    src: string;
    fileName: string;
    mimeType: string;
  }> | null>(null);
  const galleryRevokeRef = useRef<(() => void) | null>(null);
  useEffect(() => {
    if (!mediaGalleryOpen) {
      galleryRevokeRef.current?.();
      galleryRevokeRef.current = null;
      setGalleryItems(mapQuarantineItemsToMediaGallery(props.items));
      return;
    }
    let cancelled = false;
    void (async () => {
      const hydrated = await hydrateMediaGalleryPreviews(props.ports, props.items);
      if (cancelled) {
        hydrated.revokeAll();
        return;
      }
      galleryRevokeRef.current?.();
      galleryRevokeRef.current = hydrated.revokeAll;
      setGalleryItems(hydrated.items);
    })();
    return () => {
      cancelled = true;
      galleryRevokeRef.current?.();
      galleryRevokeRef.current = null;
    };
  }, [mediaGalleryOpen, props.items, props.ports]);
  const filteredVaultRows = useMemo(
    () => sortVaultMediaIndexRows(
      filterVaultMediaIndexRows(vaultRows, vaultFilter),
      vaultSort,
    ),
    [vaultFilter, vaultRows, vaultSort],
  );
  const vaultKindCounts = useMemo(
    () => countVaultMediaByKind(props.items),
    [props.items],
  );
  const visibleQuarantineItems = useMemo(() => {
    if (vaultKind === "all") {
      return props.items;
    }
    return props.items.filter(
      (item) => classifyVaultMediaKind(item.mimeType) === vaultKind,
    );
  }, [props.items, vaultKind]);

  const refreshVaultIndex = () => {
    if (!props.vaultMediaIndexPorts) {
      setVaultRows([]);
      setVaultError(null);
      return;
    }
    void (async () => {
      try {
        const rows = await props.vaultMediaIndexPorts!.listIndex();
        setVaultRows(rows);
        setVaultError(null);
      } catch (error) {
        setVaultRows([]);
        setVaultError(error instanceof Error ? error.message : String(error));
      }
    })();
  };

  useEffect(() => {
    if (!props.vaultMediaIndexPorts) {
      setVaultRows([]);
      setVaultError(null);
      return;
    }
    let cancelled = false;
    void (async () => {
      try {
        const rows = await props.vaultMediaIndexPorts!.listIndex();
        if (!cancelled) {
          setVaultRows(rows);
          setVaultError(null);
        }
      } catch (error) {
        if (!cancelled) {
          setVaultRows([]);
          setVaultError(error instanceof Error ? error.message : String(error));
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [props.vaultMediaIndexPorts]);

  const onIndexInVault = async (item: QuarantineItem) => {
    if (!props.vaultMediaIndexPorts) {
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const remoteUrl = buildCasVaultRemoteUrl(item.id);
      if (!remoteUrl) {
        setStatus(t("files.status.hashRequired"));
        return;
      }
      await props.vaultMediaIndexPorts.upsertRef({
        remoteUrl,
        fileName: item.fileName,
        contentType: item.mimeType,
        sizeBytes: item.byteLength,
        relativePath: item.quarantineRelativePath,
        explicitChatSave: true,
      });
      setStatus(t("files.status.indexed").replace("{name}", item.fileName));
      refreshVaultIndex();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t("files.status.indexFailed"));
    } finally {
      setBusy(false);
    }
  };

  const onRemoveVaultRef = async (remoteUrl: string) => {
    if (!props.vaultMediaIndexPorts) {
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      await props.vaultMediaIndexPorts.deleteRef(remoteUrl);
      setStatus(t("files.status.removed"));
      refreshVaultIndex();
    } catch (error) {
      setStatus(error instanceof Error ? error.message : t("files.status.removeFailed"));
    } finally {
      setBusy(false);
    }
  };

  const onAttachClick = () => {
    fileInputRef.current?.click();
  };

  const onFetchCasByHash = () => {
    const wire = props.fileTransferWire;
    if (!wire) {
      setStatus(t("files.status.fetchUnbound"));
      return;
    }
    setBusy(true);
    setStatus(null);
    void (async () => {
      try {
        const result = await fetchRemasterCasBlobByContentHash({
          quarantine: props.ports,
          transport: wire.remasterFetchTransport,
          contentHash: fetchHash,
        });
        setStatus(result.detail);
        if (result.ok) {
          await props.onItemsChanged();
        }
      } catch (error) {
        setStatus(error instanceof Error ? error.message : t("files.status.fetchFailed"));
      } finally {
        setBusy(false);
      }
    })();
  };

  const onAttachFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) {
      return;
    }
    setBusy(true);
    setStatus(null);
    try {
      const selected = Array.from(files);
      let stored = 0;
      let lastName = "";
      let lastQuarantined = false;
      let firstFailure: string | null = null;
      for (const file of selected) {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const result = await props.ports.attachBytes({
          fileName: file.name,
          mimeType: file.type || "application/octet-stream",
          bytes,
        });
        if (!result.ok) {
          firstFailure ??= result.reason;
          continue;
        }
        stored += 1;
        lastName = result.item.fileName;
        lastQuarantined = result.item.contentAvailabilityState === "quarantined";
      }
      if (stored === 0) {
        setStatus(firstFailure ?? t("files.status.attachFailed"));
        return;
      }
      if (stored === 1) {
        setStatus(
          lastQuarantined
            ? `Stored ${lastName} (quarantined · preview denied)`
            : `Stored ${lastName} in sandbox`,
        );
      } else {
        setStatus(
          firstFailure
            ? `Stored ${stored} of ${selected.length} files · some failed (${firstFailure})`
            : `Stored ${stored} files in sandbox`,
        );
      }
      await props.onItemsChanged();
    } finally {
      setBusy(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <section
      className={`storage-door storage-door--sfi2 storage-door--sfi3 storage-door--sfi14 storage-door--ffw3 storage-door--${PRE_BETA8_VISUAL_PORT_STAMP} product-door product-door-surface vault-files-door vault-browser--ffw3${props.demoFace === true ? " storage-door--stranger" : ""}`}
      data-testid="storage-door"
      data-sfi14={STRANGER_FIRST_IMPRESSION_WAVE14_STAMP}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={`${HUMAN_FIRST_HFR18_STAMP} ${FILES_FACES_WAVE1_STAMP} ${FILES_FACES_WAVE3_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE2_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE3_STAMP} ${STRANGER_FIRST_IMPRESSION_WAVE14_STAMP} ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-ga1e={GA1E_STAMP}
      data-files-faces={`${FILES_FACES_WAVE1_STAMP} ${FILES_FACES_WAVE3_STAMP}`}
      data-sfi2={STRANGER_FIRST_IMPRESSION_WAVE2_STAMP}
      data-sfi3={STRANGER_FIRST_IMPRESSION_WAVE3_STAMP}
      data-stranger-first={props.demoFace === true ? "true" : "false"}
      data-view={vaultViewMode}
      data-vault-busy={busy ? "true" : "false"}
    >
      {busy ? (
        <div
          className="vault-stage-loading-overlay"
          data-testid="vault-stage-loading"
          aria-busy="true"
        >
          <RemasterStageLoading
            fill={false}
            visual="vault-stage"
            label={t("files.storing")}
            showLabel
          />
        </div>
      ) : null}
      <VaultChromeHeader
        counts={vaultKindCounts}
        activeKind={vaultKind}
        onKindChange={setVaultKind}
        locationScope={vaultLocation}
        onLocationChange={setVaultLocation}
        onSecureUpload={onAttachClick}
        viewMode={vaultViewMode}
        onViewModeChange={setVaultViewMode}
        fileCount={props.items.length}
        onRefresh={() => {
          void (async () => {
            try {
              await props.onItemsChanged();
              refreshVaultIndex();
            } catch {
              // status handled by panel refresh affordances
            }
          })();
        }}
        busy={busy}
        uploadLabel={busy ? t("files.storing") : HUMAN_FIRST_HFR18_SECURE_UPLOAD}
      />
      <div className="sr-only">
        <FilesProductHeader />
      </div>
      <div className="sr-only">
        <FilesSummaryStrip fileCount={props.items.length} />
      </div>
      <div
        className={`vault-files-cta-row storage-actions vault-browser-toolbar-secondary${props.items.length === 0 ? " vault-browser-toolbar-secondary--empty" : " vault-browser-toolbar-secondary--dense"}`}
      >
        <button
          type="button"
          className="sr-only"
          data-testid="storage-attach"
          data-lab-soak-panel={props.demoFace === true ? "true" : undefined}
          disabled={busy}
          onClick={onAttachClick}
        >
          {HUMAN_FIRST_HFR18_SECURE_UPLOAD}
        </button>
        {/* Donor densify — gallery opens from tile preview · keep testid for contracts. */}
        <button
          type="button"
          className="sr-only"
          data-testid="storage-media-gallery-open"
          disabled={props.items.length === 0}
          onClick={() => {
            if (props.items.length > 0) {
              setMediaGalleryOpen(true);
            }
          }}
        >
          {t("files.browseMedia")}
        </button>
      </div>
      <MediaGalleryOverlayView
        open={mediaGalleryOpen}
        title={HUMAN_FIRST_HFR18_GALLERY_TITLE}
        subtitle={HUMAN_FIRST_HFR18_GALLERY_SUBTITLE}
        emptyHint={
          strangerFace
            ? STRANGER_FIRST_IMPRESSION_WAVE15_GALLERY_EMPTY_PRODUCT
            : "No vault media in this filter · Soft L3 invent not claimed · AV Pass not claimed"
        }
        items={galleryItems}
        onClose={() => setMediaGalleryOpen(false)}
        onSelect={(id) => {
          const item = props.items.find((row) => row.id === id);
          setMediaGalleryOpen(false);
          if (!item) {
            setStatus(t("files.status.selected").replace("{id}", id));
            return;
          }
          setStatus(
            `Opening vault preview · ${item.fileName} · AV Pass not claimed · Soft L3 invent not claimed`,
          );
          void (async () => {
            try {
              const preview = await props.ports.createPreviewObjectUrl(item.id);
              if (!preview.ok) {
                setStatus(preview.reason ?? "Preview unavailable");
                return;
              }
              setGalleryVaultPreview({
                src: preview.objectUrl,
                fileName: item.fileName,
                mimeType: item.mimeType,
              });
            } catch (error) {
              setStatus(
                error instanceof Error ? error.message : "Preview failed",
              );
            }
          })();
        }}
      />
      {galleryVaultPreview ? (
        <VaultPreviewDoor
          open
          src={galleryVaultPreview.src}
          fileName={galleryVaultPreview.fileName}
          mimeType={galleryVaultPreview.mimeType}
          metaLine="Locally Synchronized · Vault source"
          onClose={() => {
            const src = galleryVaultPreview.src;
            setGalleryVaultPreview(null);
            props.ports.revokePreviewObjectUrl(src);
          }}
          onOpenVaultFolder={() => {
            setStatus(
              "Vault folder · already on Files · Soft L3 invent not claimed · AV Pass not claimed",
            );
          }}
          onFavorite={() => {
            setStatus(
              "Favorite kept local honesty · Soft L3 invent not claimed · vault favorites Pass not claimed",
            );
          }}
          onSaveToVault={() => {
            setStatus(
              "Save to Vault honesty · already sandboxed when local · Soft L3 invent not claimed · AV Pass not claimed",
            );
          }}
          onCopySource={() => {
            void (async () => {
              try {
                await navigator.clipboard.writeText(galleryVaultPreview.fileName);
                setStatus(
                  "Copied source name · Soft L3 invent not claimed · Continuity invent not claimed",
                );
              } catch {
                setStatus("Copy unavailable");
              }
            })();
          }}
          onPlayerStatus={(playerMessage) => {
            setStatus(playerMessage);
          }}
        />
      ) : null}

      {props.demoFace === true ? null : (
      <header data-door-duplicate-header="true" data-lab-soak-panel="true">
        <h2 data-testid="storage-door-title">Files</h2>
        <p className="lede" data-testid="storage-door-lede">
          Sandboxed attachment repository for this profile. Preview and export
          stay in quarantine policy — no system auto-open.
        </p>
        <p className="muted" data-lab-soak-panel="true" data-testid="storage-door-lede-honesty">
          Soft L3 paused · ≠ antivirus · production DHT unsupported this release.
        </p>
        <FileTransferHonestyPanel wire={props.fileTransferWire} />
        </header>
      )}

      {props.demoFace === true ? null : (
      <div className="storage-actions" data-lab-soak-panel="true">
        <div
          className="storage-fetch-cas-lab"
          data-testid="storage-fetch-cas-lab"
          data-lab-soak-panel="true"
        >
          <Label htmlFor="storage-fetch-cas-hash">Fetch by content hash (lab CAS)</Label>
          <Input
            id="storage-fetch-cas-hash"
            data-testid="storage-fetch-cas-hash"
            value={fetchHash}
            disabled={busy || !props.fileTransferWire}
            onChange={(event) => setFetchHash(event.target.value)}
            placeholder={t("files.vault.hashPlaceholder")}
          />
          <Button
            type="button"
            size="sm"
            variant="outline"
            data-testid="storage-fetch-cas"
            disabled={busy || !props.fileTransferWire || fetchHash.trim().length < 16}
            onClick={onFetchCasByHash}
          >
            Fetch into quarantine
          </Button>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="storage-quarantine-refresh"
          disabled={busy}
          onClick={() => {
            void (async () => {
              setStatus(null);
              try {
                await props.onItemsChanged();
                setStatus(
                  strangerFace
                    ? t("files.status.quarantineRefreshed")
                    : t("files.status.quarantineRefreshedLab"),
                );
              } catch (error) {
                setStatus(error instanceof Error ? error.message : t("files.status.refreshFailed"));
              }
            })();
          }}
        >
          {t("files.refresh")}
        </Button>
      </div>
      )}

      {/* Always mount — Secure Upload / vault-secure-upload need this on stranger face too.
          Lab soak chrome above stays demoFace-gated · ≠ Soft L3 invent. */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        className="sr-only"
        data-testid="storage-file-input"
        onChange={(event) => {
          void onAttachFiles(event.target.files);
        }}
      />

      {status ? (
        <div className="auth-actions">
          <p className="pt-status" data-testid="storage-status">{status}</p>
          
          
        </div>
      ) : null}

      {props.demoFace === true || !props.vaultMediaIndexPorts ? null : (
        <div
          className="storage-vault-index"
          data-testid="storage-vault-index"
          data-lab-soak-panel="true"
        >
          
          
          <h3 data-testid="storage-vault-title">Kernel vault index</h3>
          <p className="continuity-door-sub" data-testid="storage-vault-sub">
            Refs via persistence · upsert/delete · ≠ plaintext media · ≠ production DHT.
          </p>
          <div className="auth-actions">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="storage-vault-index-refresh"
              disabled={busy}
              onClick={refreshVaultIndex}
            >
              Refresh vault index
            </Button>
              
              
          </div>
          <div className="auth-field">
            <Label htmlFor="storage-vault-index-filter" data-testid="storage-vault-index-filter-label">Filter vault refs</Label>
            
            
            <Input
              id="storage-vault-index-filter"
              data-testid="storage-vault-index-filter"
              value={vaultFilter}
              onChange={(event) => setVaultFilter(event.target.value)}
              placeholder={t("files.vault.filterPlaceholder")}
              disabled={busy}
            />
            <span className="sr-only" data-testid="storage-vault-index-filter-placeholder">{t("files.vault.filterPlaceholder")}</span>
            {vaultFilter.trim() ? (
              <Button
                type="button"
                size="sm"
                variant="outline"
                data-testid="storage-vault-index-filter-clear"
                disabled={busy}
                onClick={() => setVaultFilter("")}
              >
                Clear vault filter
              </Button>
            ) : null}
            
            
              
              
          </div>
          <div className="auth-actions">
            <Button
              type="button"
              size="sm"
              variant="outline"
              data-testid="storage-vault-index-sort"
              data-sort={vaultSort}
              disabled={busy}
              onClick={() => setVaultSort((value) => nextVaultMediaIndexSort(value))}
            >
              Sort: {vaultMediaIndexSortLabel(vaultSort)}
            </Button>
            
            
          </div>
          <p data-testid="storage-vault-index-count">
            Vault refs: {filteredVaultRows.length}
            {vaultFilter.trim() ? ` · filtered from ${vaultRows.length}` : ""}
          </p>
          {vaultError ? (
            <div className="auth-actions">
              <p className="muted" role="alert" data-testid="storage-vault-index-error">
                {vaultError}
              </p>
              
              
            </div>
          ) : null}
          {filteredVaultRows.length > 0 ? (
            <ul data-testid="storage-vault-index-list">
              
              
              {filteredVaultRows.map((row) => (
                <li key={row.remoteUrl} data-testid="storage-vault-index-row">
                  
                  
                  <span data-testid="storage-vault-index-row-label">
                    {row.fileName}
                    {row.contentType ? ` · ${row.contentType}` : ""}
                  </span>
                  {" "}
                  
                  
                  
                  {" "}
                  
                  
                  
                  {" "}
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    data-testid="storage-vault-index-remove"
                    disabled={busy}
                    onClick={() => {
                      void onRemoveVaultRef(row.remoteUrl);
                    }}
                  >
                    {t("files.vault.remove")}
                  </Button>
                  {" "}
                  
                  
                </li>
              ))}
            </ul>
          ) : (
            <div className="auth-actions">
              <p className="muted" data-testid="storage-vault-index-empty">
                {vaultRows.length > 0 && vaultFilter.trim()
                  ? t("files.vault.empty.filter")
                  : t("files.vault.empty.none")}
              </p>
              
              
            </div>
          )}
        </div>
      )}

      <QuarantinePanel
        ports={props.ports}
        items={visibleQuarantineItems}
        onItemsChanged={props.onItemsChanged}
        variant="repository"
        demoFace={props.demoFace}
        viewMode={vaultViewMode}
        onSendToChat={props.onSendToChat}
        sendToChatDisabled={props.sendToChatDisabled}
        sendToChatLabel={t("files.sendToChat")}
        onIndexInVault={
          props.vaultMediaIndexPorts ? onIndexInVault : undefined
        }
        indexInVaultDisabled={busy}
        casBlobTransport={props.fileTransferWire?.remasterFetchTransport}
        onEmptyPrimaryAction={onAttachClick}
      />

      {props.demoFace === true ? null : (
      <footer
        className="settings-honesty"
        data-testid="storage-honesty"
        data-lab-soak-panel="true"
      >
        Quarantine path · multi-attach · discard · vault ref upsert/delete ·
        export = save-as with consent · Soft L3 Fixed not claimed · Continuity Pass not claimed ·
        productionDhtPass not claimed · AV invent not claimed
      </footer>
      )}
      </section>
  );
}
