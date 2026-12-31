/**
 * Wave D — Scan QR into Add paste (camera + image file).
 * ≠ Soft L3 invent · ≠ camera Pass · paste-from-scan still first-class.
 */

import { useEffect, useRef, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  QR_SCAN_WAVE_D_STAMP,
  decodeQrFromImageData,
  loadImageDataFromFile,
  normalizeQrScanPayload,
} from "./qr-scan-wave-d";

export type TrustAddQrScanPanelProps = Readonly<{
  busy?: boolean;
  onScanned: (payload: string) => void;
  onStatus?: (message: string) => void;
}>;

export function TrustAddQrScanPanel(props: TrustAddQrScanPanelProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const busy = props.busy === true;

  const stopCamera = () => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const stream = streamRef.current;
    streamRef.current = null;
    if (stream) {
      for (const track of stream.getTracks()) {
        track.stop();
      }
    }
    const video = videoRef.current;
    if (video) {
      video.srcObject = null;
    }
    setCameraOpen(false);
  };

  useEffect(() => () => {
    stopCamera();
  }, []);

  const onDetected = (text: string) => {
    const normalized = normalizeQrScanPayload(text);
    if (!normalized) {
      props.onStatus?.("QR empty");
      return;
    }
    stopCamera();
    props.onScanned(normalized);
    props.onStatus?.("QR scanned into paste field");
  };

  const startCamera = () => {
    setCameraError(null);
    void (async () => {
      if (
        typeof navigator === "undefined"
        || !navigator.mediaDevices?.getUserMedia
      ) {
        setCameraError("Camera unavailable on this device · paste the scanned text or choose an image");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          audio: false,
          video: { facingMode: { ideal: "environment" } },
        });
        streamRef.current = stream;
        setCameraOpen(true);
        const video = videoRef.current;
        if (video) {
          video.srcObject = stream;
          await video.play();
        }
        const canvas = document.createElement("canvas");
        const tick = () => {
          const current = videoRef.current;
          if (!current || current.readyState < 2) {
            rafRef.current = window.requestAnimationFrame(tick);
            return;
          }
          canvas.width = current.videoWidth || 640;
          canvas.height = current.videoHeight || 480;
          const ctx = canvas.getContext("2d", { willReadFrequently: true });
          if (!ctx || canvas.width < 8 || canvas.height < 8) {
            rafRef.current = window.requestAnimationFrame(tick);
            return;
          }
          ctx.drawImage(current, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const decoded = decodeQrFromImageData(imageData);
          if (decoded.ok) {
            onDetected(decoded.text);
            return;
          }
          rafRef.current = window.requestAnimationFrame(tick);
        };
        rafRef.current = window.requestAnimationFrame(tick);
      } catch (error) {
        stopCamera();
        setCameraError(
          error instanceof Error
            ? error.message
            : "Camera permission denied · paste scanned text or choose an image",
        );
      }
    })();
  };

  const onPickFile = (file: File | null) => {
    if (!file) {
      return;
    }
    void (async () => {
      try {
        const imageData = await loadImageDataFromFile(file);
        const decoded = decodeQrFromImageData(imageData);
        if (!decoded.ok) {
          props.onStatus?.("No QR found in image");
          return;
        }
        onDetected(decoded.text);
      } catch (error) {
        props.onStatus?.(
          error instanceof Error ? error.message : "Could not read image",
        );
      }
    })();
  };

  return (
    <div
      className={`trust-add-qr-scan trust-add-qr-scan--${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-testid="trust-add-qr-scan"
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-obscur-visual={PRE_BETA8_VISUAL_PORT_STAMP}
      data-qr-scan={QR_SCAN_WAVE_D_STAMP}
    >
      <div className="trust-add-qr-scan-actions">
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-testid="trust-add-qr-scan-start"
          disabled={busy || cameraOpen}
          onClick={startCamera}
        >
          Scan QR
        </Button>
        <label className="trust-add-qr-file-label">
          <span className="sr-only">Choose QR image</span>
          <input
            type="file"
            accept="image/*"
            capture="environment"
            data-testid="trust-add-qr-file"
            disabled={busy}
            onChange={(event) => {
              const file = event.target.files?.[0] ?? null;
              onPickFile(file);
              event.target.value = "";
            }}
          />
          <Button
            type="button"
            size="sm"
            variant="ghost"
            data-testid="trust-add-qr-file-button"
            disabled={busy}
            onClick={(event) => {
              const input = (event.currentTarget.parentElement)?.querySelector("input");
              if (input instanceof HTMLInputElement) {
                input.click();
              }
            }}
          >
            From image
          </Button>
        </label>
        {cameraOpen ? (
          <Button
            type="button"
            size="sm"
            variant="ghost"
            data-testid="trust-add-qr-scan-stop"
            onClick={stopCamera}
          >
            Stop camera
          </Button>
        ) : null}
      </div>

      <p className="muted trust-add-qr-hint" data-testid="trust-add-qr-hint">
        Point at a Share Me contact QR, or paste what another device scanned.
      </p>

      {cameraError ? (
        <p className="muted trust-add-qr-error" data-testid="trust-add-qr-error" role="status">
          {cameraError}
        </p>
      ) : null}

      <div
        className="trust-add-qr-preview"
        data-testid="trust-add-qr-preview"
        data-open={cameraOpen ? "true" : "false"}
        hidden={!cameraOpen}
      >
        <video
          ref={videoRef}
          className="trust-add-qr-video"
          data-testid="trust-add-qr-video"
          playsInline
          muted
        />
      </div>
    </div>
  );
}
