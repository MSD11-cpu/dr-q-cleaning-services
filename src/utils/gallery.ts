export function clampPercentage(value: number): number {
  if (!Number.isFinite(value)) return 50;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function wrapSlideIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  return ((index % total) + total) % total;
}

export function computeSlideProgress(activeIndex: number, total: number): number {
  if (total <= 0) return 0;
  const clamped = wrapSlideIndex(activeIndex, total);
  return Math.round(((clamped + 1) / total) * 100);
}
