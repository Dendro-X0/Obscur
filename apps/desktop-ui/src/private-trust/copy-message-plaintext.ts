/**
 * R66 — copy message plaintext to the device clipboard.
 * ≠ Soft L3 invent · ≠ Continuity invent · ≠ peer share invent · ≠ cross-device clipboard sync.
 */

export const copyMessagePlaintext = async (text: string): Promise<boolean> => {
  const value = typeof text === "string" ? text : "";
  if (!value) {
    return false;
  }
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall through to textarea path.
    }
  }
  if (typeof document === "undefined") {
    return false;
  }
  try {
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.left = "-9999px";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
};
