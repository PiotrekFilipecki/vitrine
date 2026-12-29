// The same nine-day lead and 10:00 UTC launch used by Store since Q1.
export const DAY = 86_400_000;
export const WEEK = 7 * DAY;
export const SNEAKER = 'court-sneaker';

export function releaseAt(savedAt, lead = 9) {
  return (Math.floor(savedAt / DAY) + lead) * DAY + 10 * 3_600_000;
}

// Only the three baked glass presets from dateFrost. Each sits above its clearer neighbour.
// Blend their pixels as the clock moves, without requesting a GPU bake on each pointer event.
export const STOPS = [1, 7, 30];
export function opacityAt(days, index) {
  const lower = STOPS[index - 1] ?? 0;
  return Math.max(0, Math.min(1, (days - lower) / (STOPS[index] - lower)));
}

export function readEntries(raw, handles, now) {
  const entries = new Map();
  if (!Array.isArray(raw)) return entries;
  for (const item of raw) {
    if (!handles.has(item?.handle)) continue;
    const { handle, saved, seen } = item;
    if (Number.isSafeInteger(saved) && saved > 0 && saved <= now)
      entries.set(handle, {
        handle,
        saved,
        seen: Number.isSafeInteger(seen) && seen >= saved && seen <= now ? seen : saved,
      });
  }
  return entries;
}
