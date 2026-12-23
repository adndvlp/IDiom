import {assertSchema, ContentError} from '../../src/domain/content/schema.mts';
import type {Id, Locale, LocalizedText, Review, Status} from '../../src/domain/content/types.mts';
import {frontmatter} from './frontmatter.mts';

export const cardTypes = ['words', 'rule', 'sound', 'script', 'dialogue', 'text'] as const;
export type CardType = (typeof cardTypes)[number];

export interface LessonMeta {
  title: LocalizedText;
  goal: LocalizedText;
  writing?: string;
  sourceIds: Id[];
  status?: Status;
  review?: Review;
}

export interface LessonRow {
  location: string;
  cells: Record<string, string>;
}

export interface LessonCard {
  id: Id;
  type: CardType;
  location: string;
  fields: Record<string, string>;
  explanation: Record<Locale, string>;
  rows: LessonRow[];
}

export interface LessonSource {
  id: Id;
  file: string;
  meta: LessonMeta;
  cards: LessonCard[];
}

/** Las fichas de palabras definen vocabulario; las de sonidos y escritura usan las mismas columnas sin definirlo. */
export const holdsWords = (type: CardType) => type === 'words' || type === 'sound' || type === 'script';
const explains = (type: CardType) => type === 'rule' || type === 'sound' || type === 'script';

function columns(type: CardType, locales: readonly Locale[]) {
  if (holdsWords(type)) return {required: ['text', 'reading', ...locales], optional: ['pos', 'parts']};
  return {required: [...(type === 'dialogue' ? ['who'] : []), 'text', ...locales], optional: []};
}

export function parseLesson(input: string, id: Id, file: string, locales: readonly Locale[]): LessonSource {
  const {metadata, body} = frontmatter(input, file);
  assertSchema<LessonMeta>(metadata, 'lessonMeta', file);
  for (const text of [metadata.title, metadata.goal]) {
    for (const locale of locales) {
      if (!Object.hasOwn(text, locale)) throw new ContentError('locale', file, `faltan el título o el objetivo en ${locale}`);
    }
  }
  const cards: LessonCard[] = [];
  let card: LessonCard | undefined;
  let section: Locale | undefined;
  let header: string[] | undefined;
  const offset = input.slice(0, input.length - body.length).split('\n').length;

  for (const [index, raw] of body.split(/\r?\n/).entries()) {
    const line = raw.trim();
    const location = `${file}:${index + offset}`;
    const fail = (detail: string): never => { throw new ContentError('markdown', location, detail); };
    if (line.startsWith('## ')) {
      const [, type, cardId] = /^## ([a-z]+) ([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(line) ?? fail('se espera ## tipo id-de-ficha');
      if (!cardTypes.includes(type as CardType)) fail(`tipo de ficha desconocido: ${type}`);
      card = {id: cardId, type: type as CardType, location, fields: {}, explanation: {}, rows: []};
      cards.push(card);
      section = header = undefined;
      continue;
    }
    if (!line) {
      if (section) card!.explanation[section] += '\n';
      continue;
    }
    if (!card) return fail('la lección debe comenzar con una ficha: ## tipo id-de-ficha');
    if (line.startsWith('### ')) {
      const locale = line.slice(4).trim();
      if (!explains(card.type) || !locales.includes(locale) || Object.hasOwn(card.explanation, locale) || header) {
        fail(`explicación no admitida, repetida o fuera de lugar: ${locale}`);
      }
      section = locale;
      card.explanation[locale] = '';
    } else if (line.startsWith('|')) {
      section = undefined;
      const cells = line.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim());
      if (!header) {
        const {required, optional} = columns(card.type, locales);
        const unknown = cells.find((name) => !required.includes(name) && !optional.includes(name));
        const missing = required.find((name) => !cells.includes(name));
        if (unknown !== undefined || missing || new Set(cells).size !== cells.length) {
          fail(`columnas de ${card.type}: ${required.join(', ')}; sobra o falta ${unknown ?? missing ?? 'una columna repetida'}`);
        }
        header = cells;
      } else if (!cells.every((cell) => /^:?-+:?$/.test(cell))) {
        if (cells.length !== header.length) fail(`la fila tiene ${cells.length} celdas; se esperan ${header.length}`);
        const row = Object.fromEntries(header.map((name, column) => [name, cells[column]]));
        const empty = columns(card.type, locales).required.find((name) => !row[name]);
        if (empty) fail(`falta ${empty}`);
        card.rows.push({location, cells: row});
      }
    } else if (section) {
      card.explanation[section] += `${line}\n`;
    } else {
      const [, name, value] = /^- ([a-zA-Z-]+): (.+)$/.exec(line) ?? fail('se espera un atributo «- nombre: valor»');
      if (header || Object.hasOwn(card.fields, name)) fail(`atributo repetido o fuera de lugar: ${name}`);
      if (!locales.includes(name) && !['concepts', 'previous', 'revision'].includes(name)) fail(`atributo desconocido: ${name}`);
      card.fields[name] = value.trim();
    }
  }

  for (const {type, location, fields, explanation, rows} of cards) {
    if (!rows.length) throw new ContentError('markdown', location, 'la ficha no tiene filas');
    for (const locale of locales) {
      if (!fields[locale]) throw new ContentError('markdown', location, `falta el título en ${locale}`);
      if (explains(type) && !explanation[locale]?.trim()) throw new ContentError('markdown', location, `falta la explicación en ${locale}`);
    }
  }
  if (!cards.length) throw new ContentError('markdown', file, 'la lección no tiene fichas');
  return {id, file, meta: metadata, cards};
}
