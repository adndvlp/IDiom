import type {Grade, ReviewDeferral, ReviewEvent, ReviewIdentity} from './types.mts';

export const day = 86_400_000;
const retryDelay = 10 * 60_000;
const maxInterval = 365;

export interface ReviewState extends ReviewIdentity {
  itemId: string;
  dueAt: number;
  intervalDays: number;
  algorithm: 'interval-v1';
  lastEventId: string;
}

export function itemId({cardId, exerciseId, locale}: ReviewIdentity): string {
  return `${cardId}/${exerciseId}/${locale}`;
}

export function compareIds(left: string, right: string) {
  return left < right ? -1 : left > right ? 1 : 0;
}

export function isReviewTime(value: unknown): value is number {
  return typeof value === 'number' && Number.isSafeInteger(value) && value >= 0 && value <= 8_640_000_000_000_000 - maxInterval * day;
}

function interval(grade: Grade, previous: number) {
  switch (grade) {
    case 'again': return 0;
    case 'hard': return Math.max(1, Math.round(previous * 1.2));
    case 'good': return Math.max(1, Math.round(previous * 2));
    case 'easy': return Math.max(3, Math.round(previous * 3));
  }
}

export function scheduleReviews(items: readonly ReviewIdentity[], events: readonly ReviewEvent[],
  deferrals: readonly ReviewDeferral[] = []): ReviewState[] {
  const current = new Map(items.map((item) => [itemId(item), item]));
  const scheduled = new Map<string, ReviewState>();
  const seen = new Set<string>();
  for (const event of [...events].sort((a, b) => a.at - b.at || compareIds(a.id, b.id))) {
    if (seen.has(event.id) || !isReviewTime(event.at)) continue;
    seen.add(event.id);
    const key = itemId(event);
    const item = current.get(key);
    if (!item || item.revision !== event.revision) continue;
    const intervalDays = Math.min(maxInterval, interval(event.grade, scheduled.get(key)?.intervalDays ?? 0));
    scheduled.set(key, {...item, itemId: key, intervalDays, dueAt: event.at + (intervalDays * day || retryDelay),
      algorithm: 'interval-v1', lastEventId: event.id});
  }

  for (const deferral of deferrals) {
    const state = scheduled.get(itemId(deferral));
    if (state?.revision === deferral.revision && state.lastEventId === deferral.lastEventId && deferral.dueAt > state.dueAt) {
      state.dueAt = deferral.dueAt;
    }
  }
  return Array.from(scheduled.values()).sort((a, b) => a.dueAt - b.dueAt || compareIds(a.itemId, b.itemId));
}
