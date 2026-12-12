import {isReviewTime, itemId} from '../learning/schedule.mts';
import {grades} from '../learning/types.mts';
import type {Grade, ReviewDeferral, ReviewEvent, ReviewIdentity} from '../learning/types.mts';

export const reviewName = 'idiom.review.v1';

export interface ReviewData {version: 1; enabled: boolean; events: ReviewEvent[]; deferrals: ReviewDeferral[]}

export type ReviewChange = {kind: 'enable'; enabled: boolean} | {kind: 'record'; event: ReviewEvent} |
  {kind: 'defer'; deferral: ReviewDeferral} | {kind: 'reset'; languageId: string; locale: string} |
  {kind: 'import'; data: ReviewData};

export const emptyReviews: ReviewData = {version: 1, enabled: false, events: [], deferrals: []};
const editorialId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const localeTag = /^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/;
const eventId = /^[a-zA-Z0-9-]{1,80}$/;

function object(value: unknown): Record<string, unknown> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) throw new Error('invalid review object');
  return value as Record<string, unknown>;
}

function identity(value: Record<string, unknown>): ReviewIdentity {
  const {cardId, exerciseId, locale, revision} = value;
  const parts = typeof cardId === 'string' ? cardId.split('/') : [];
  if (typeof cardId !== 'string' || parts.length !== 2 || !parts.every((id) => editorialId.test(id)) ||
      typeof exerciseId !== 'string' || !editorialId.test(exerciseId) || typeof locale !== 'string' || !localeTag.test(locale) ||
      typeof revision !== 'number' || !Number.isSafeInteger(revision) || revision < 1) throw new Error('invalid review identity');
  return {cardId: cardId as ReviewIdentity['cardId'], exerciseId, locale, revision};
}

function reviewEvent(value: unknown): ReviewEvent {
  const fields = object(value);
  const {id, at, grade, mode, correct} = fields;
  if (typeof id !== 'string' || !eventId.test(id) || !isReviewTime(at) || !grades.includes(grade as Grade) ||
      (mode !== 'graded' && mode !== 'self') || (mode === 'graded' ? typeof correct !== 'boolean' : correct !== undefined)) {
    throw new Error('invalid review event');
  }
  const base = {...identity(fields), id, grade: grade as Grade, at};
  return mode === 'graded' ? {...base, mode, correct: correct as boolean} : {...base, mode};
}

function reviewDeferral(value: unknown): ReviewDeferral {
  const fields = object(value);
  const {at, dueAt, lastEventId} = fields;
  if (!isReviewTime(at) || !isReviewTime(dueAt) || dueAt < at || typeof lastEventId !== 'string' || !eventId.test(lastEventId)) {
    throw new Error('invalid review deferral');
  }
  return {...identity(fields), at, dueAt, lastEventId};
}

function deferralKey(deferral: ReviewDeferral) {
  return `${itemId(deferral)}/${deferral.revision}/${deferral.lastEventId}`;
}

function mergeDeferrals(prior: ReviewDeferral[], additions: ReviewDeferral[]): ReviewDeferral[] {
  const byKey = new Map(prior.map((entry) => [deferralKey(entry), entry]));
  for (const next of additions) {
    const key = deferralKey(next);
    const previous = byKey.get(key);
    if (!previous || next.dueAt > previous.dueAt || (next.dueAt === previous.dueAt && next.at > previous.at)) byKey.set(key, next);
  }
  return Array.from(byKey.values());
}

export function validateReviewData(value: unknown): ReviewData {
  const {version, enabled, events, deferrals} = object(value);
  if (version !== 1 || typeof enabled !== 'boolean' || !Array.isArray(events) || !Array.isArray(deferrals)) {
    throw new Error('invalid review data');
  }
  const unique = new Map<string, ReviewEvent>();
  for (const raw of events) {
    const event = reviewEvent(raw);
    if (!unique.has(event.id)) unique.set(event.id, event);
  }
  return {version, enabled, events: Array.from(unique.values()), deferrals: mergeDeferrals([], deferrals.map(reviewDeferral))};
}

export function applyReviewChange(data: ReviewData, change: ReviewChange): ReviewData {
  switch (change.kind) {
    case 'enable': return {...data, enabled: change.enabled};
    case 'reset': {
      const keep = ({cardId, locale}: ReviewIdentity) => locale !== change.locale || !cardId.startsWith(`${change.languageId}/`);
      return {...data, events: data.events.filter(keep), deferrals: data.deferrals.filter(keep)};
    }
    case 'record': {
      if (!data.enabled || data.events.some(({id}) => id === change.event.id)) return data;
      return {...data, events: [...data.events, reviewEvent(change.event)]};
    }
    case 'defer': {
      if (!data.enabled) return data;
      return {...data, deferrals: mergeDeferrals(data.deferrals, [reviewDeferral(change.deferral)])};
    }
    case 'import': {
      const events = new Map(data.events.map((event) => [event.id, event]));
      for (const event of change.data.events) if (!events.has(event.id)) events.set(event.id, event);
      return {...data, events: Array.from(events.values()), deferrals: mergeDeferrals(data.deferrals, change.data.deferrals)};
    }
  }
}
