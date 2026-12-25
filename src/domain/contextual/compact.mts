import type {ReadableExpression, ReadableLocalization} from '../reading/types.mts';
import type {CorpusEntry, CorpusReference} from './types.mts';

type Segment = ReadableExpression['segments'][number];
type Reading = ReadableExpression['readings'][number];
type Gloss = ReadableLocalization['glosses'][number];

/** Un segmento con la lectura y la glosa que solo le corresponden a él. */
interface Token {
  segment: Omit<Segment, 'id'>;
  readings?: Omit<Reading, 'segmentIds'>[];
  glosses?: Omit<Gloss, 'segmentIds'>[];
}
type Frame = Omit<ReadableExpression, 'id' | 'text' | 'segments' | 'readings'>;
type Setting = Omit<ReadableLocalization, 'naturalTranslation' | 'glosses'>;
type Target = Omit<CorpusReference, 'path'> & {page: string};
/** Identificador, marco, segmentos, lecturas de varios segmentos, localización, traducción, términos y fichas. */
type Row = [id: string, frame: number, tokens: number[], readings: Reading[], setting: number, translation: string,
  terms: number, targets: number[]];

/** Partición de la consulta contextual con cada palabra, ficha y dato común escritos una sola vez. */
export interface PackedCorpus {
  format: 2;
  frames: Frame[];
  tokens: Token[];
  settings: Setting[];
  terms: string[][];
  targets: Target[];
  /** Una fila por expresión. Las que no caben en ese molde se guardan enteras. */
  rows: (Row | CorpusEntry)[];
}

const segmentId = (index: number) => `s${index + 1}`;
const owned = ({segmentIds}: {segmentIds?: readonly string[]}, id: string) => segmentIds?.length === 1 && segmentIds[0] === id;
const anchor = (id: string) => `#expression-${id}`;

function table<Value>() {
  const values: Value[] = [];
  const known = new Map<string, number>();
  return {values, add(value: Value) {
    const text = JSON.stringify(value);
    const index = known.get(text) ?? values.push(value) - 1;
    known.set(text, index);
    return index;
  }};
}

function tokensOf({segments, readings}: ReadableExpression, glosses: readonly Gloss[]): Token[] {
  return segments.map(({id, ...segment}) => {
    const token: Token = {segment};
    const own = readings.filter((reading) => owned(reading, id)).map(({segmentIds, ...reading}) => reading);
    const meanings = glosses.filter((gloss) => owned(gloss, id)).map(({segmentIds, ...gloss}) => gloss);
    if (own.length) token.readings = own;
    if (meanings.length) token.glosses = meanings;
    return token;
  });
}

function unpackRow([id, frame, tokens, readings, setting, translation, terms, targets]: Row, packed: PackedCorpus): CorpusEntry {
  const parts = tokens.map((index) => packed.tokens[index]);
  const segmentIds = (index: number) => [segmentId(index)];
  const shared = packed.frames[frame];
  const entry: CorpusEntry = {
    key: `${shared.languageId}/${id}`,
    expression: {
      ...shared, id, text: parts.map(({segment}) => segment.text).join(''),
      segments: parts.map(({segment}, index) => ({...segment, id: segmentId(index)}) as Segment),
      readings: [...readings, ...parts.flatMap(({readings: own = []}, index) =>
        own.map((reading) => ({...reading, segmentIds: segmentIds(index)}) as Reading))],
    } as ReadableExpression,
    terms: [...packed.terms[terms]],
    references: targets.map((index) => {
      const {page, ...target} = packed.targets[index];
      return {...target, path: page + anchor(id)};
    }),
    examples: [],
    alternatives: [],
  };
  if (setting >= 0) {
    entry.localization = {...packed.settings[setting], naturalTranslation: translation, glosses: parts.flatMap(({glosses = []}, index) =>
      glosses.map((gloss) => ({...gloss, segmentIds: segmentIds(index)}) as Gloss))};
  }
  return entry;
}

function sorted(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sorted);
  if (!value || typeof value !== 'object') return value;
  return Object.fromEntries(Object.entries(value).filter(([, item]) => item !== undefined)
    .sort(([a], [b]) => a < b ? -1 : 1).map(([key, item]) => [key, sorted(item)]));
}
const same = (a: unknown, b: unknown) => JSON.stringify(sorted(a)) === JSON.stringify(sorted(b));

export function packCorpus(entries: readonly CorpusEntry[]): PackedCorpus {
  const frames = table<Frame>();
  const tokens = table<Token>();
  const settings = table<Setting>();
  const terms = table<string[]>();
  const targets = table<Target>();
  const packed: PackedCorpus = {format: 2, frames: frames.values, tokens: tokens.values, settings: settings.values,
    terms: terms.values, targets: targets.values, rows: []};
  for (const entry of entries) {
    const {id, text, segments, readings, ...frame} = entry.expression;
    const {naturalTranslation = '', glosses = [], ...setting} = entry.localization ?? {} as Partial<ReadableLocalization>;
    const end = anchor(id);
    const row: Row = [id, frames.add(frame), tokensOf(entry.expression, glosses).map(tokens.add),
      readings.filter(({segmentIds}) => segmentIds?.length !== 1), entry.localization ? settings.add(setting as Setting) : -1,
      naturalTranslation, terms.add(entry.terms), entry.references.map(({path, ...target}) => targets.add({...target,
        page: path.endsWith(end) ? path.slice(0, -end.length) : path}))];
    // Solo se compacta lo que se recupera idéntico; una expresión con otra forma viaja entera.
    packed.rows.push(same(unpackRow(row, packed), entry) ? row : entry);
  }
  return packed;
}

export function unpackCorpus(value: unknown): CorpusEntry[] {
  const packed = value as PackedCorpus | null;
  if (packed?.format !== 2 || !Array.isArray(packed.rows)) throw new Error('Invalid corpus');
  return packed.rows.map((row) => Array.isArray(row) ? unpackRow(row, packed) : row);
}
