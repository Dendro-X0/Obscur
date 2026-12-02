import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const HERE = dirname(fileURLToPath(import.meta.url));
/** G4a — reuse PWA-installed Tauri plugins (no duplicate desktop-ui registry install). */
const pwaTauri = (pkg: string) => resolve(HERE, `../pwa/node_modules/${pkg}`);

/** Cut 3.1 — Vite remaster face. Port 3350 avoids Next static-dev on 3340. */
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@tauri-apps/plugin-fs": pwaTauri("@tauri-apps/plugin-fs"),
      "@tauri-apps/api": pwaTauri("@tauri-apps/api"),
      "@tauri-apps/plugin-dialog": pwaTauri("@tauri-apps/plugin-dialog"),
    },
  },
  server: {
    host: "127.0.0.1",
    port: 3350,
    strictPort: true,
    // Soft L3 Fixed Pass / remaster lab: retired Copy cue-mine trees flood Windows
    // file watchers (EMFILE) and stall AuthDoor reload under Tauri WebView2 CDP.
    watch: {
      ignored: [
        "**/private-trust/chrome/**",
        "**/_cue_retired*/**",
        "**/src/_cue_retired*/**",
      ],
    },
  },
  preview: {
    host: "127.0.0.1",
    port: 3350,
    strictPort: true,
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, "/");
          if (norm.includes("/node_modules/react/") || norm.includes("/node_modules/react-dom/")) {
            return "react-vendor";
          }
          if (
            norm.includes("/packages/ui-kit/")
            || norm.includes("/node_modules/@dweb/ui-kit/")
            || norm.includes("/node_modules/@obscur/ui-kit/")
          ) {
            return "ui-kit";
          }
          return undefined;
        },
      },
    },
  },
});
