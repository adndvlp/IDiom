import {markKey} from '../domain/standards/coverage.mts';
import type {StudyIdentity} from '../domain/standards/types.mts';

export interface StudyData {version: 1; marks: string[]}
export interface StudyChange {identity: StudyIdentity; studied: boolean}
export const emptyStudy: StudyData = {version: 1, marks: []};
const keyPattern = /^(?:[a-z0-9]+(?:-[a-z0-9]+)*\/){4}[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/;

export function validateStudyData(value: unknown): StudyData {
  if (typeof value !== 'object' || !value || !('version' in value) || value.version !== 1 ||
      !('marks' in value) || !Array.isArray(value.marks) ||
      !value.marks.every((key: unknown) => typeof key === 'string' && keyPattern.test(key))) {
    throw new Error('invalid standards study data');
  }
  return {version: 1, marks: Array.from(new Set<string>(value.marks))};
}

export function applyStudyChange(data: StudyData, change: StudyChange): StudyData {
  const key = markKey(change.identity);
  if (!keyPattern.test(key)) throw new Error('invalid standards study identity');
  const exists = data.marks.includes(key);
  if (exists === change.studied) return data;
  return {version: 1, marks: change.studied ? [...data.marks, key] : data.marks.filter((mark) => mark !== key)};
}
