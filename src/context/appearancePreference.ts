/**
 * Shared appearance preference reader.
 *
 * Kept outside AppContext so both the provider and Layout's MotionConfig gate
 * can read the same value without breaking the react-refresh rule.
 */
export function getAnimationsPreference(): boolean {
  try {
    const raw = localStorage.getItem('linguaread_appearance');
    if (!raw) return true;
    const saved = JSON.parse(raw) as { animations?: boolean };
    return saved.animations !== false;
  } catch {
    return true;
  }
}
