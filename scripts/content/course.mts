import {createHash} from 'node:crypto';
import {isReviewed} from '../../src/domain/content/relations.mts';
import {ContentError} from '../../src/domain/content/schema.mts';
import type {
  Card, CardLocalization, ConceptKey, ConceptMapping, Course, Expression, ExpressionLocalization, Group, Id, Kind,
  LanguageProfile, Lesson, Level, Locale, LocalizedText, Unit,
} from '../../src/domain/content/types.mts';
import type {Exercise} from '../../src/learning/types.mts';
import {holdsWords, parseLesson} from './lesson.mts';
import type {CardType, LessonCard, LessonRow, LessonSource} from './lesson.mts';

export interface CourseSource {
  version: 1;
  syllabus: Course['syllabus'];
  levels: (Omit<Level, 'units' | 'target'> & {
    target: Level['target'] & {wordsSha256?: string; writingSha256?: string};
    /** Palabras oficiales de este nivel que el curso ya presentó como propias en otro anterior. */
    adopts?: string[];
    units: (Omit<Unit, 'lessons'> & {lessons: Id[]})[];
  })[];
  speakers: Record<Id, LocalizedText>;
  retired: {id: Id; groupId: Id; replacedBy: Id}[];
}

interface Word {
  /** Nombre en las lecciones: el texto y, si otra palabra se escribe igual, un número. */
  key: string;
  text: string;
  reading: string;
  /** Acepciones por locale; la primera es la glosa en las frases. */
  senses: Record<Locale, string[]>;
  pos?: string;
  parts: {text: string; reading: string; gloss: Record<Locale, string>}[];
  origin: 'syllabus' | 'support' | 'name';
  lesson: number;
  location: string;
}

interface Piece {
  text: string;
  word?: Word;
  overrides: string[];
  options: string[];
  /** Separador de lectura con la pieza anterior: espacio, unión o guion. */
  joint: ' ' | '·' | '-';
}

const maxWords = 20;
const longSentence = 4;
const maxRepeats = 3;
const kinds: Record<CardType, Kind> = {words: 'lexeme', rule: 'rule', sound: 'sound', script: 'script', dialogue: 'dialogue', text: 'dialogue'};
const categories = new Set(['noun', 'proper-noun', 'pronoun', 'verb', 'auxiliary', 'adjective', 'adverb', 'determiner', 'adposition',
  'conjunction', 'numeral', 'classifier', 'particle', 'interjection']);
const punctuation = /^[\p{P}\p{S}]+$/u;
const latinMarks: Record<string, string> = {'，': ',', '、': ',', '。': '.', '？': '?', '！': '!', '：': ':', '；': ';', '“': '"', '”': '"', '……': '…'};
const prompts: Record<Locale, {meaning(text: string): string; gap(text: string, translation: string): string; order(translation: string): string}> = {
  es: {
    meaning: (text) => `¿Qué significa «${text}»?`,
    gap: (text, translation) => `Completa: ${text} «${translation}»`,
    order: (translation) => `Ordena las palabras: «${translation}»`,
  },
  en: {
    meaning: (text) => `What does “${text}” mean?`,
    gap: (text, translation) => `Complete: ${text} “${translation}”`,
    order: (translation) => `Put the words in order: “${translation}”`,
  },
};

const hash = (value: string) => createHash('sha256').update(value).digest('hex');
const spaced = (value: string) => value.replaceAll('_', ' ');

/** «过2» es la segunda palabra que se escribe 过. El número distingue palabras en las lecciones y no se publica. */
function readKey(key: string) {
  const [, text = key, number] = /^(.*\D)([2-9])$/u.exec(key) ?? [];
  return {text, ...(number && {previous: number === '2' ? text : text + (Number(number) - 1)})};
}

/** Une sílabas de una palabra. El apóstrofo separa las que empiezan por a, o, e. */
function join(first: string, next: string) {
  const initial = next.normalize('NFD')[0]?.toLowerCase();
  return first + (first && initial && 'aoe'.includes(initial) ? "'" : '') + next;
}

const visibleReading = (reading: string) => reading.split(' ').map((word) => word.split('·').reduce(join, '')).join(' ');

function readSentence(pieces: readonly Piece[]) {
  let reading = '';
  let glued = true;
  for (const {text, word, joint} of pieces) {
    if (!word) {
      const opening = text === '“';
      reading += (opening && reading ? ' ' : '') + (latinMarks[text] ?? text);
      glued = opening;
      continue;
    }
    if (joint === '·') reading = join(reading, word.reading);
    else reading += (glued ? '' : joint) + word.reading;
    glued = false;
  }
  // Un fragmento sin punto final, como «七点半», no es una oración y conserva la minúscula.
  if (!/[.?!]"?$/.test(reading)) return reading;
  return reading.replace(/(^"?|[.?!]"? |: ")(\p{Ll})/gu, (_, before: string, letter: string) => before + letter.toUpperCase());
}

export function compileCourse(source: CourseSource, sources: ReadonlyMap<Id, string>, profile: LanguageProfile, directory: string) {
  const {availableLocales: locales, id: languageId} = profile;
  const [system] = profile.defaultReadingSystems;
  const file = `${directory}/course.json`;
  const reject = (code: string, location: string, detail: string): never => { throw new ContentError(code, location, detail); };
  function localized(text: LocalizedText) {
    for (const locale of locales) if (!Object.hasOwn(text, locale)) reject('locale', file, `falta un texto en ${locale}`);
  }

  for (const locale of locales) if (!prompts[locale]) reject('locale', file, `falta la consigna de los ejercicios en ${locale}`);
  Object.values(source.speakers).forEach(localized);
  const order = source.levels.flatMap(({id, label, goal, units}) => {
    [label, goal, ...units.map((unit) => unit.label)].forEach(localized);
    return units.flatMap(({lessons}) => lessons.map((lesson) => ({lesson, level: id})));
  });
  const positions = new Map(order.map(({lesson}, index) => [lesson, index]));
  if (positions.size !== order.length) reject('duplicate', file, 'una lección aparece dos veces en el curso');
  for (const id of sources.keys()) if (!positions.has(id)) reject('reference', file, `la lección ${id} no está en el curso`);
  const lessons = order.map(({lesson, level}) => {
    const text = sources.get(lesson);
    if (text === undefined) return reject('reference', file, `falta la lección ${lesson}`);
    return {...parseLesson(text, lesson, `${directory}/lessons/${lesson}.md`, locales), level};
  });
  for (const locale of locales) {
    const titles = new Map<string, string>();
    for (const {file: location, meta} of lessons) {
      const title = meta.title[locale];
      if (titles.has(title)) reject('course/title', location, `«${title}» ya es el título de ${titles.get(title)}`);
      titles.set(title, location);
    }
  }

  const lexicon = new Map<string, Word>();
  const written = new Set<string>();
  const characters = new Set<string>();

  function defineWord({location, cells}: LessonRow, lesson: number): Word {
    const support = cells.text.startsWith('+');
    const key = support ? cells.text.slice(1) : cells.text;
    const {text} = readKey(key);
    const {pos} = cells;
    if (pos && !categories.has(pos)) reject('markdown', location, `categoría desconocida: ${pos}`);
    const senses = Object.fromEntries(locales.map((locale) => [locale, cells[locale].split(';').map((sense) => sense.trim())]));
    const pieces = cells.parts ? cells.parts.split(/\s+/) : [];
    const readings = cells.reading.split(/[· ]/);
    if (pieces.length && pieces.length !== readings.length) {
      reject('course/word', location, `${text}: ${pieces.length} partes y ${readings.length} lecturas`);
    }
    const parts = pieces.map((piece, index) => {
      const [part, gloss = ''] = piece.split('=');
      const glosses = gloss.split('/');
      if (glosses.length !== locales.length || glosses.includes('')) reject('course/word', location, `${part}: falta la glosa de la parte`);
      return {text: part, reading: readings[index], gloss: Object.fromEntries(locales.map((locale, column) => [locale, spaced(glosses[column])]))};
    });
    if (parts.length && parts.map((part) => part.text).join('') !== text) reject('course/word', location, `las partes no forman ${text}`);
    return {key, text, reading: visibleReading(cells.reading), senses, parts, lesson, location, ...(pos && {pos}),
      origin: support ? 'support' : pos === 'proper-noun' ? 'name' : 'syllabus'};
  }

  const vocabulary = lessons.map((lesson, index) => {
    const tables = lesson.cards.filter(({type}) => type === 'words');
    const words = tables.flatMap(({rows}) => rows.map((row) => defineWord(row, index)));
    for (const word of words) {
      const known = lexicon.get(word.key);
      if (known) reject('course/word', word.location, `${word.key} ya se define en ${known.location}`);
      const {previous} = readKey(word.key);
      if (previous && !lexicon.has(previous)) reject('course/word', word.location, `${word.key} necesita que ${previous} ya esté definida`);
      lexicon.set(word.key, word);
      for (const character of word.text) characters.add(character);
    }
    for (const {rows} of lesson.cards.filter(({type}) => type === 'script')) {
      for (const {cells} of rows) for (const character of cells.text) characters.add(character);
    }
    const count = words.filter(({origin}) => origin !== 'name').length;
    if (count > maxWords) reject('course/load', lesson.file, `${count} palabras nuevas; el máximo es ${maxWords}`);
    const has = (...types: CardType[]) => lesson.cards.some(({type}) => types.includes(type));
    if (tables.length > 1 || (tables.length && !(has('rule') && has('dialogue', 'text')))) {
      reject('course/shape', lesson.file, 'una lección con vocabulario tiene una ficha de palabras, gramática y un diálogo o texto');
    }
    for (const character of lesson.meta.writing ?? '') {
      if (!characters.has(character)) reject('course/writing', lesson.file, `${character} no aparece en ninguna palabra ni ficha de escritura presentada`);
      if (written.has(character)) reject('course/writing', lesson.file, `${character} ya se escribe en otra lección`);
      written.add(character);
    }
    return words;
  });

  const cards: Card[] = [];
  const expressions = new Map<Id, Expression>();
  const cardLocalizations: CardLocalization[] = [];
  const expressionLocalizations = new Map<string, ExpressionLocalization>();
  const exercises: Exercise[] = [];
  const mappings = new Map<ConceptKey, Id[]>();
  const occurrences = new Map<Id, number>();
  const uses = new Map<string, {own: boolean; levels: Set<Id>; sentences: Set<Id>}>(
    [...lexicon.keys()].map((key) => [key, {own: false, levels: new Set(), sentences: new Set()}]));

  const identify = (prefix: 'w' | 's', ...identity: string[]) => `${prefix}-${hash(identity.join('\n')).slice(0, 12)}`;

  function addExpression(id: Id, text: string, reading: string, segments: Expression['segments'], readings: string[],
    glosses: (locale: Locale) => ExpressionLocalization['glosses'], translation: (locale: Locale) => string, lesson: LessonSource, location: string) {
    const {status = 'draft', review, sourceIds} = lesson.meta;
    if (!expressions.has(id)) {
      const spoken = segments.filter(({kind}) => kind !== 'punctuation');
      expressions.set(id, {id, languageId, text, lang: profile.tag, revision: 1, segments, audioIds: [], sourceIds,
        readings: system ? [{system, value: reading},
          ...spoken.map((segment, index) => ({system, value: readings[index], segmentIds: [segment.id]}))] : []});
    }
    for (const locale of locales) {
      const row: ExpressionLocalization = {expressionId: id, locale, status, sourceRevision: 1, naturalTranslation: translation(locale),
        glosses: glosses(locale), ...(review && {review})};
      const known = expressionLocalizations.get(`${locale}/${id}`);
      if (known && (known.naturalTranslation !== row.naturalTranslation || JSON.stringify(known.glosses) !== JSON.stringify(row.glosses))) {
        reject('course/repeat', location, `«${text}» ya tiene otra traducción o glosa: ${known.naturalTranslation}`);
      }
      if (!known || (isReviewed(status) && !isReviewed(known.status))) expressionLocalizations.set(`${locale}/${id}`, row);
    }
    return id;
  }

  function addWord(word: Word, lesson: LessonSource) {
    const {key, text, reading, senses, parts, pos} = word;
    // La primera palabra conserva su identidad. El número entra en la de otra con el mismo texto y la misma lectura.
    let taken = false;
    for (let {previous} = readKey(key); previous; ({previous} = readKey(previous))) taken ||= lexicon.get(previous)?.reading === reading;
    const id = identify('w', text, reading, ...(taken ? [key] : []));
    const kind = pos === 'particle' ? 'function' as const : 'meaning' as const;
    const translation = (locale: Locale) => senses[locale].join(', ');
    const segments = parts.length ? parts.map((part, index) => ({id: `s${index + 1}`, text: part.text, kind: 'morpheme' as const})) :
      [{id: 's1', text, kind: 'word' as const, ...(pos && {pos})}];
    return addExpression(id, text, reading, segments, parts.length ? parts.map((part) => part.reading) : [reading],
      (locale) => parts.length ? parts.map(({gloss}, index) => ({segmentIds: [`s${index + 1}`], text: gloss[locale], kind: 'meaning'})) :
        [{segmentIds: ['s1'], text: translation(locale), kind}], translation, lesson, word.location);
  }

  function parseSentence(source: string, lesson: number, location: string) {
    const known = (text: string, glossed = false) => {
      const word = lexicon.get(text);
      if (!word) return reject('course/unknown', location, `${text} no está en el vocabulario del curso`);
      // Una palabra que se escribe como otra ya presentada se puede adelantar si la frase trae su glosa en todos los idiomas.
      const {previous} = readKey(text);
      const early = glossed && previous !== undefined && lexicon.get(previous)!.lesson <= lesson;
      if (word.lesson > lesson && !early) reject('course/unknown', location, `${text} se presenta después, en ${lessons[word.lesson].id}`);
      return word;
    };
    return source.split(/\s+/).flatMap((token) => {
      if (punctuation.test(token)) return [{text: token, overrides: [], options: [], joint: ' '} satisfies Piece];
      return token.split(/(?=[·-])/).map((part): Piece => {
        const joint = part[0] === '·' || part[0] === '-' ? part[0] : ' ';
        const [form, gloss = ''] = (joint === ' ' ? part : part.slice(1)).split('=');
        const [text, ...options] = form.startsWith('[') && form.endsWith(']') ? form.slice(1, -1).split('/') : [form];
        if (form.startsWith('[') && !options.length) reject('markdown', location, 'el hueco necesita al menos otra opción');
        const overrides = gloss ? gloss.split('/').map(spaced) : [];
        const word = known(text, overrides.length === locales.length && !overrides.includes(''));
        const choices = options.map((option) => known(option).text);
        if (choices.includes(word.text)) reject('markdown', location, `${text}: una opción se escribe igual que la respuesta`);
        if (overrides.length > locales.length) reject('markdown', location, `${text}: sobran glosas`);
        return {text: word.text, word, overrides, options: choices, joint};
      });
    });
  }

  function addSentence({location, cells}: LessonRow, lesson: LessonSource, position: number, card: Card) {
    const ordered = cells.text.startsWith('~');
    const pieces = parseSentence(cells.text.replace(/^~\s*/, ''), position, location);
    const spoken = pieces.flatMap(({word}) => word ? [word] : []);
    const text = pieces.map((piece) => piece.text).join('');
    const reading = readSentence(pieces);
    const segments = pieces.map(({text: form, word}, index) => ({id: `s${index + 1}`, text: form,
      kind: word ? 'word' as const : 'punctuation' as const, ...(word?.pos && {pos: word.pos})}));
    const id = addExpression(identify('s', text, reading), text, reading, segments, spoken.map((word) => word.reading),
      (locale) => pieces.flatMap(({word, overrides}, index) => word ? [{segmentIds: [`s${index + 1}`],
        text: overrides[locales.indexOf(locale)] || word.senses[locale][0],
        kind: word.pos === 'particle' ? 'function' as const : 'meaning' as const}] : []),
      (locale) => cells[locale], lesson, location);

    const count = (occurrences.get(id) ?? 0) + 1;
    occurrences.set(id, count);
    if (count > (spoken.length >= longSentence ? 1 : maxRepeats)) reject('course/repeat', location, `«${text}» se repite en el curso`);
    for (const word of spoken) {
      const use = uses.get(word.key)!;
      use.own ||= word.lesson === position;
      use.levels.add(lessons[position].level);
      use.sentences.add(id);
    }

    const feedback = (locale: Locale) => `${text} · ${reading} · ${cells[locale]}`;
    const gaps = pieces.flatMap((piece, index) => piece.options.length ? [{...piece, index}] : []);
    if (gaps.length > 1) reject('markdown', location, 'una frase admite un solo hueco');
    for (const {index, text: answer, options} of gaps) {
      const prompt = pieces.map((piece, at) => at === index ? '___' : piece.text).join('');
      addExercise(card, lesson, id, 'gap', (locale) => ({kind: 'choice', prompt: prompts[locale].gap(prompt, cells[locale]),
        feedback: feedback(locale), acceptedAnswers: [answer], distractors: options}));
    }
    if (ordered) {
      const tokens = pieces.reduce<string[]>((rest, {text: form, word, joint}) =>
        !word ? rest : joint === ' ' ? [...rest, form] : [...rest.slice(0, -1), rest.at(-1) + form], []);
      if (tokens.length < 3) reject('markdown', location, 'ordenar requiere al menos tres palabras');
      const shuffled = tokens.map((token, index) => ({token, index, rank: hash(`${id}/${index}`)})).sort((a, b) => a.rank < b.rank ? -1 : 1);
      if (shuffled.every(({token}, index) => token === tokens[index])) shuffled.push(shuffled.shift()!);
      addExercise(card, lesson, id, 'order', (locale) => ({kind: 'order', prompt: prompts[locale].order(cells[locale]), feedback: feedback(locale),
        tokens: shuffled.map(({token}) => token), acceptedOrders: [tokens.map((_, index) => shuffled.findIndex((item) => item.index === index))],
        separator: ''}));
    }
    return id;
  }

  function addExercise(card: Card, {meta}: LessonSource, expressionId: Id, name: string,
    content: (locale: Locale) => Pick<Exercise, 'kind' | 'prompt' | 'feedback'> & Partial<Exercise>) {
    for (const locale of locales) {
      exercises.push({id: `${expressionId}-${name}`, cardId: card.id, revision: card.revision, cardRevision: card.revision,
        expressionRefs: [{id: expressionId, revision: 1}], locale, status: meta.status ?? 'draft', ...(meta.review && {review: meta.review}),
        assessment: 'graded', competencyIds: [], ...content(locale)});
    }
  }

  function askMeanings(words: readonly Word[], ids: readonly Id[], card: Card, lesson: LessonSource) {
    const eligible = words.filter(({origin, pos}) => origin !== 'name' && pos !== 'particle');
    for (const word of eligible) {
      const id = ids[words.indexOf(word)];
      const others = eligible.filter((other) => other.text !== word.text && locales.every((locale) =>
        !other.senses[locale].some((sense) => word.senses[locale].includes(sense))))
        .map((other) => ({other, rank: `${other.pos === word.pos ? 0 : 1}${hash(`${id}/${other.text}`)}`}))
        .sort((a, b) => a.rank < b.rank ? -1 : 1).map(({other}) => other);
      const answer = (item: Word, locale: Locale) => item.senses[locale].join(', ');
      const distractors: Word[] = [];
      for (const other of others) {
        if (distractors.length < 3 && distractors.every((item) => locales.every((locale) => answer(item, locale) !== answer(other, locale)))) distractors.push(other);
      }
      if (!distractors.length) continue;
      addExercise(card, lesson, id, 'meaning', (locale) => ({kind: 'choice', answerIn: 'explanation', prompt: prompts[locale].meaning(word.text),
        feedback: `${word.text} · ${word.reading} · ${answer(word, locale)}`, acceptedAnswers: [answer(word, locale)],
        distractors: distractors.map((item) => answer(item, locale))}));
    }
  }

  function addCard(entry: LessonCard, lesson: LessonSource, position: number) {
    const {id, type, fields, explanation, rows, location} = entry;
    const {status = 'draft', review, sourceIds} = lesson.meta;
    const revision = fields.revision ? Number(fields.revision) : 1;
    const conceptIds = (fields.concepts ? fields.concepts.split(/,\s*/) : []) as ConceptKey[];
    const card: Card = {id, languageId, groupId: lesson.id, kind: kinds[type], status, conceptIds, prerequisites: [], expressionIds: [],
      exampleIds: [], sourceIds, revision, exampleException: 'Las frases de la lección son sus ejemplos.',
      ...(fields.previous && {previousGroupIds: [fields.previous]}), ...(review && {review})};
    for (const concept of conceptIds) mappings.set(concept, [...mappings.get(concept) ?? [], id]);

    let ids: Id[];
    if (holdsWords(type)) {
      const words = type === 'words' ? vocabulary[position] : rows.map((row) => defineWord(row, position));
      ids = words.map((word) => addWord(word, lesson));
      if (type === 'words') askMeanings(words, ids, card, lesson);
    } else {
      ids = rows.map((row) => addSentence(row, lesson, position, card));
    }
    card.expressionIds = [...new Set(ids)];
    const speakers = type === 'dialogue' ? rows.map(({cells, location: line}) => {
      if (!Object.hasOwn(source.speakers, cells.who)) reject('reference', line, `hablante desconocido: ${cells.who}`);
      return cells.who;
    }) : [];
    if (type === 'dialogue' || type === 'text') {
      card.lines = ids.map((expressionId, index) => ({expressionId, ...(speakers[index] && {speaker: speakers[index]})}));
    }
    if (!Number.isSafeInteger(revision) || revision < 1) reject('markdown', location, 'la revisión debe ser un entero positivo');
    cards.push(card);
    for (const locale of locales) {
      cardLocalizations.push({cardId: id, locale, status, sourceRevision: revision, title: fields[locale],
        definition: explanation[locale]?.trim() || lesson.meta.goal[locale], searchTerms: [], ...(review && {review}),
        ...(speakers.length && {speakers: Object.fromEntries(speakers.map((who) => [who, source.speakers[who][locale]]))})});
    }
  }
  for (const [position, lesson] of lessons.entries()) for (const card of lesson.cards) addCard(card, lesson, position);

  for (const [position, words] of vocabulary.entries()) {
    const unused = words.filter(({key, origin}) => origin === 'syllabus' && !uses.get(key)!.own);
    if (unused.length) reject('course/unused', lessons[position].file, `ninguna frase de la lección usa ${unused.map(({key}) => key).join(', ')}`);
  }
  // Cada huella resume una lista del temario. Las filas que el curso marca como propias (+ o nombre) quedan fuera y pueden crecer.
  const covers = (items: readonly string[], total: number, digest?: string) =>
    items.length === total && (!total || hash([...items].sort().join('\n')) === digest);
  const adopted = new Set<string>();
  for (const [index, {id, target, complete, adopts = []}] of source.levels.entries()) {
    const earlier = new Set(source.levels.slice(0, index).map((level) => level.id));
    const recovered = adopts.map((key) => {
      const word = lexicon.get(key);
      if (!word || word.origin !== 'support' || !earlier.has(lessons[word.lesson].level) || adopted.has(key)) {
        return reject('course/adopts', file, `${id}: ${key} tiene que ser una palabra propia (+) de un nivel anterior y recogerse una sola vez`);
      }
      adopted.add(key);
      return word;
    });
    if (!complete) continue;
    const characters = lessons.filter(({level}) => level === id).flatMap(({meta}) => [...meta.writing ?? '']);
    if (!covers(characters, target.writing, target.writingSha256)) {
      reject('course/coverage', file, `${id}: los ${characters.length} caracteres para escribir no son los ${target.writing} del temario`);
    }
    const idle = recovered.filter(({key}) => !uses.get(key)!.levels.has(id));
    if (idle.length) reject('course/unused', file, `${id}: ninguna frase del nivel usa ${idle.map(({key}) => key).join(', ')}`);
    const words = [...vocabulary.flatMap((entries, position) => lessons[position].level === id ? entries : [])
      .filter(({origin}) => origin === 'syllabus'), ...recovered];
    if (!covers(words.map(({text}) => text), target.words, target.wordsSha256)) {
      reject('course/coverage', file, `${id}: las ${words.length} palabras oficiales del curso no son las ${target.words} del temario`);
    }
    const rare = words.filter(({key}) => uses.get(key)!.sentences.size < 2);
    if (rare.length) reject('course/unused', file, `${id}: aparecen en una sola frase ${rare.map(({key}) => key).join(', ')}`);
  }

  for (const {id, groupId, replacedBy} of source.retired) {
    cards.push({id, languageId, groupId, kind: 'expression', status: 'retired', conceptIds: [], prerequisites: [], expressionIds: [],
      exampleIds: [], sourceIds: [], revision: 1, replacedBy});
  }

  const levels = source.levels.map(({units, target: {wordsSha256: _, writingSha256: __, ...target}, adopts: ___, ...level}): Level => {
    let number = 0;
    return {...level, target, units: units.map((unit) => ({...unit, lessons: unit.lessons.map((id): Lesson => {
      const position = positions.get(id)!;
      const {meta, cards: entries} = lessons[position];
      return {id, ...(vocabulary[position].length && {number: ++number}), title: meta.title, goal: meta.goal, writing: meta.writing ?? '',
        cardIds: entries.map((card) => card.id)};
    })}))};
  });
  const groups = lessons.map(({id}, index): Group => ({id, order: index + 1, overviewException: 'La lección muestra su objetivo.'}));
  return {
    course: {syllabus: source.syllabus, levels} satisfies Course,
    groupOrder: groups.map(({id}) => id), groups, cards, cardLocalizations, exercises,
    expressions: [...expressions.values()],
    expressionLocalizations: [...expressionLocalizations.values()],
    mappings: [...mappings].map(([conceptId, cardIds]): ConceptMapping => ({conceptId, relation: 'direct', cardIds})),
  };
}
