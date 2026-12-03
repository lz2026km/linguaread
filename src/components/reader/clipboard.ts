/**
 * Clipboard helpers shared by reader surfaces.
 *
 * Uses the async Clipboard API exclusively: `document.execCommand('copy')` is
 * deprecated and unavailable in several embedded webviews, so callers get a
 * boolean result and can show their own failure message instead.
 */
export async function copyText(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) return false;
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}
