import { useEffect, useState } from "react";
import { HUMAN_FIRST_HFR32_STAMP } from "../human-first-remaster-hfr32";
import { PRE_BETA8_VISUAL_PORT_STAMP } from "../pre-beta8-visual-port";
import type { RemasterTitleBarChrome } from "./title-bar-chrome";
import { TitleBarProfileChip } from "./TitleBarProfileChip";
import { WindowControls } from "./WindowControls";
import {
  isDesktopUiTauriShell,
  windowIsMaximized,
  windowMaximize,
  windowUnmaximize,
} from "./window-tauri";

/**
 * Custom frameless title bar — drag region + logo + optional profile chip + window controls.
 * R12 / V2 / NF1 / HFR32 · Soft L3 / Continuity Pass not claimed · ≠ invent native-perf Pass.
 */

export type TitleBarProps = Readonly<{
  title?: string;
  showControls?: boolean;
  /** R12 — published by AuthDoor when shell-ready. */
  chrome?: RemasterTitleBarChrome | null;
}>;

export function TitleBar(props: TitleBarProps) {
  const title = props.title ?? "Obscur";
  const showControls = props.showControls !== false;
  const chrome = props.chrome ?? null;
  const [mounted, setMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDesktop(isDesktopUiTauriShell());
  }, []);

  const onDragDoubleClick = (): void => {
    if (!isDesktopUiTauriShell()) {
      return;
    }
    void (async () => {
      const maximized = await windowIsMaximized({ forceFresh: true });
      if (maximized) {
        await windowUnmaximize();
      } else {
        await windowMaximize();
      }
    })();
  };

  if (!mounted) {
    return null;
  }

  // Tauri always shows the bar; browser shows it when unlocked chrome is published.
  if (!isDesktop && !chrome) {
    return null;
  }

  return (
    <div
      className={`titlebar-root titlebar-root--${HUMAN_FIRST_HFR32_STAMP} titlebar-root--pb8v1 relative z-[13050] flex h-12 shrink-0 items-center px-3 titlebar-glass`}
      data-testid="desktop-ui-title-bar"
      data-obscur-visual={`nf1 ${PRE_BETA8_VISUAL_PORT_STAMP}`}
      data-pb8v1={PRE_BETA8_VISUAL_PORT_STAMP}
      data-hfr32={HUMAN_FIRST_HFR32_STAMP}
      data-has-profile-chrome={chrome ? "true" : "false"}
    >
      <div className="pointer-events-none absolute inset-0 titlebar-gradient" />

      <div
        className="relative z-10 flex shrink-0 select-none items-center gap-2.5"
        data-tauri-drag-region
        data-testid="titlebar-drag-brand"
        onDoubleClick={onDragDoubleClick}
      >
        <div className="flex h-6 w-6 items-center justify-center" data-tauri-drag-region>
          <img
            src="/obscur-logo-light.svg"
            alt=""
            width={24}
            height={24}
            className="h-full w-full dark:hidden"
            draggable={false}
            data-tauri-drag-region
            data-testid="titlebar-logo"
          />
          <img
            src="/obscur-logo-dark.svg"
            alt=""
            width={24}
            height={24}
            className="hidden h-full w-full dark:block"
            draggable={false}
            data-tauri-drag-region
            data-testid="titlebar-logo-dark"
          />
          <span className="sr-only" data-testid="titlebar-logo-alt">(decorative)</span>
        </div>
        <span
          className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-900 opacity-80 dark:text-zinc-100"
          data-tauri-drag-region
          data-testid="titlebar-title"
        >
          {title}
        </span>
      </div>

      <div
        className="h-full min-w-0 flex-1"
        data-tauri-drag-region
        data-testid="titlebar-drag-region"
        onDoubleClick={onDragDoubleClick}
      />

      <div
        className="titlebar-trailing relative z-10 flex shrink-0 items-center"
        data-testid="titlebar-trailing"
      >
        {chrome ? <TitleBarProfileChip chrome={chrome} /> : null}
        {showControls && isDesktop ? (
          <>
            <span className="titlebar-trailing-sep" aria-hidden="true" />
            <WindowControls />
          </>
        ) : null}
      </div>
    </div>
  );
}
