import { useEffect, useState } from "react";
import { Button } from "@dweb/ui-kit/button";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import {
  isDesktopUiTauriShell,
  windowClose,
  windowIsMaximized,
  windowMaximize,
  windowMinimize,
  windowUnmaximize,
} from "./window-tauri";

/**
 * NF1 / N1S2 / N1S3 — product window controls · Copy theater retired ·
 * resize → debounced window_is_maximized · maximize/unmaximize in-flight · ≠ invent N1 Pass.
 */

const IconMinimize = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const IconMaximize = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="5" y="5" width="14" height="14" rx="1.5" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const IconRestore = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M8 8h10v10" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <rect x="5" y="10" width="10" height="10" rx="1" stroke="currentColor" strokeWidth="2" />
  </svg>
);

const IconClose = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export function WindowControls() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMaximized, setIsMaximized] = useState(false);

  useEffect(() => {
    if (!isDesktopUiTauriShell()) {
      return;
    }
    setIsDesktop(true);
    void windowIsMaximized().then(setIsMaximized);
    const onResize = (): void => {
      void windowIsMaximized().then(setIsMaximized);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  if (!isDesktop) {
    return null;
  }

  return (
    <div
      className="titlebar-window-controls titlebar-window-controls--pb8v1 flex items-center gap-0.5"
      data-testid="desktop-ui-window-controls"
      data-obscur-visual={`hfr32 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="titlebar-button h-8 w-8 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
        aria-label="Minimize window"
        data-testid="window-minimize"
        onClick={() => void windowMinimize()}
      >
        <IconMinimize />
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="titlebar-button h-8 w-8 text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
        aria-label={isMaximized ? "Restore window" : "Maximize window"}
        data-testid="window-maximize"
        onClick={() => {
          void (async () => {
            const next = isMaximized
              ? await windowUnmaximize()
              : await windowMaximize();
            setIsMaximized(next);
          })();
        }}
      >
        {isMaximized ? <IconRestore /> : <IconMaximize />}
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="titlebar-button titlebar-button-close h-8 w-8 text-zinc-600 dark:text-zinc-300"
        aria-label="Close window"
        data-testid="window-close"
        onClick={() => void windowClose()}
      >
        <IconClose />
      </Button>
    </div>
  );
}
