import {createHash} from 'node:crypto';
import {lstat, readFile, readdir} from 'node:fs/promises';
import {join} from 'node:path';
import {fromMarkdown} from 'mdast-util-from-markdown';
import {compactCard, compactProfile} from './compact.mts';
import {compileCourse} from './course.mts';
import type {CourseSource} from './course.mts';
import {frontmatter} from './frontmatter.mts';
import {assertSchema, ContentError} from '../../src/domain/content/schema.mts';
import {publicAudioPath} from '../../src/domain/audio/assets.mts';
import type {Exercise} from '../../src/learning/types.mts';
import type {StandardsRegistry} from '../../src/domain/standards/types.mts';
import type {
  AudioAsset, Card, CardLocalization, ConceptMapping, ContentManifest, EditorialContent, Example,
  ExampleLocalization, Expression, ExpressionLocalization, Group, LanguageBundle, LanguageProfile,
  PublicationSelection, Source, UniversalConcept,
} from '../../src/domain/content/types.mts';

type SchemaName = Parameters<typeof assertSchema>[1];
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const localePattern = /^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/;
const decoder = new TextDecoder('utf-8', {fatal: true});

export function parseCard(input: string, location: string): Card {
  const {metadata, body} = frontmatter(input, location);
  if (body.trim()) throw new ContentError('frontmatter', location, 'el texto de ficha pertenece a su localización');
  assertSchema<Card>(metadata, 'card', location);
  return metadata;
}

const sections = new Map([
  ['definición', 'definition'], ['definition', 'definition'],
  ['para recordar', 'remember'], ['remember', 'remember'], ['to remember', 'remember'],
  ['nota', 'note'], ['note', 'note'],
]);

function markdownSections(body: string, location: string) {
  const headings = fromMarkdown(body).children.filter((node) => node.type === 'heading').filter(({depth}) => depth === 2);
  if (!headings.length || body.slice(0, headings[0].position!.start.offset).trim()) {
    throw new ContentError('markdown', location, 'el cuerpo debe comenzar con un encabezado de sección de nivel 2');
  }
  return headings.map((heading, index) => {
    const label = heading.children.length === 1 && heading.children[0].type === 'text'
      ? heading.children[0].value.trim() : '';
    const text = body.slice(heading.position!.end.offset, headings[index + 1]?.position!.start.offset).trim();
    return {label, text};
  });
}

export function parseCardLocalization(input: string, location: string): CardLocalization {
  const {metadata, body} = frontmatter(input, location);
  for (const field of ['definition', 'remember', 'notes']) {
    if (Object.hasOwn(metadata, field)) throw new ContentError('frontmatter', location, `el campo ${field} va en el cuerpo`);
  }
  const fields: {definition?: string; remember?: string; notes: string[]} = {notes: []};
  for (const {label, text} of markdownSections(body, location)) {
    const field = sections.get(label.toLowerCase());
    if (!field || !text) throw new ContentError('markdown', location, `sección desconocida o vacía: ${label}`);
    if (field === 'note') fields.notes.push(text);
    else if (field === 'definition' || field === 'remember') {
      if (fields[field]) throw new ContentError('markdown', location, `sección repetida: ${label}`);
      fields[field] = text;
    }
  }
  const result = {...metadata, ...fields};
  assertSchema<CardLocalization>(result, 'cardLocalization', location);
  return result;
}

async function readText(path: string): Promise<string> {
  try {
    if (!(await lstat(path)).isFile()) throw new Error('se requiere un archivo regular');
    return decoder.decode(await readFile(path));
  } catch (error) {
    throw new ContentError('input', path, error instanceof Error ? error.message : String(error));
  }
}

async function parseJson(path: string): Promise<unknown> {
  const input = await readText(path);
  try {
    return JSON.parse(input);
  } catch {
    throw new ContentError('input', path, 'JSON inválido');
  }
}

async function readJson<T>(path: string, definition: SchemaName): Promise<T> {
  const value = await parseJson(path);
  assertSchema<T>(value, definition, path);
  return value;
}

async function entries(path: string, optional = false): Promise<string[]> {
  try {
    if (!(await lstat(path)).isDirectory()) throw new ContentError('input', path, 'se requiere un directorio regular');
    return (await readdir(path)).filter((name) => name !== '.DS_Store').sort();
  } catch (error) {
    if (optional && (error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}

function validName(value: string, pattern: RegExp, path: string): string {
  if (!pattern.test(value)) throw new ContentError('input', path, `nombre de archivo o directorio inválido: ${value}`);
  return value;
}

function requireMatch(value: string, expected: string, path: string) {
  if (value !== expected) throw new ContentError('input', path, `la identidad declarada debe coincidir con ${expected}`);
}

async function readRecords<T>(dir: string, filename: string, name: SchemaName, optional = false): Promise<T[]> {
  if (optional && !(await entries(dir)).includes(filename)) return [];
  const path = join(dir, filename);
  const records = await parseJson(path);
  if (!Array.isArray(records)) throw new ContentError('schema', path, 'se requiere un arreglo');
  return records.map((record: unknown, index) => {
    assertSchema<T>(record, name, `${path}[${index}]`);
    return record;
  });
}

async function readDirectory<T>(dir: string, extension: '.json' | '.md', parse: (path: string, id: string) => Promise<T>) {
  const records: T[] = [];
  for (const name of await entries(dir, true)) {
    if (!name.endsWith(extension)) throw new ContentError('input', join(dir, name), `se espera extensión ${extension}`);
    const id = validName(name.slice(0, -extension.length), idPattern, dir);
    records.push(await parse(join(dir, name), id));
  }
  return records;
}

async function readProfile(path: string, names: string[], id: string) {
  if (names.includes('idioma.md') === names.includes('profile.json')) {
    throw new ContentError('input', path, 'se requiere exactamente un perfil, idioma.md o profile.json');
  }
  if (names.includes('idioma.md')) {
    const file = join(path, 'idioma.md');
    const {metadata, body} = frontmatter(await readText(file), file);
    if (body.trim()) throw new ContentError('frontmatter', file, 'el perfil solo admite metadatos');
    return compactProfile(metadata, id, file);
  }
  const file = join(path, 'profile.json');
  const profile = await readJson<LanguageProfile>(file, 'profile');
  requireMatch(profile.id, id, file);
  return {profile, sources: []};
}

export async function readLanguage(path: string, id: string): Promise<LanguageBundle> {
  validName(id, idPattern, path);
  const names = await entries(path);
  const {profile, sources: profileSources} = await readProfile(path, names, id);
  const allowed = new Set(['idioma.md', 'fichas', 'course.json', 'lessons', 'profile.json', 'groups.json', 'concepts.json', 'mappings.json', 'sources.json',
    'audio.json', 'exercises.json', 'standards.json', 'publication.json', 'groups', 'expressions', 'examples', 'locales', 'media']);
  for (const name of names) {
    if (!allowed.has(name)) throw new ContentError('input', join(path, name), 'entrada ajena al contrato');
  }

  const [groups, concepts, mappings, sources, audio, exercises, standards, publication, expressions, examples] = await Promise.all([
    readRecords<Group>(path, 'groups.json', 'group', true),
    readRecords<UniversalConcept>(path, 'concepts.json', 'concept', true),
    readRecords<ConceptMapping>(path, 'mappings.json', 'mapping', true),
    readRecords<Source>(path, 'sources.json', 'source', true),
    readRecords<AudioAsset>(path, 'audio.json', 'audio', true),
    readRecords<Exercise>(path, 'exercises.json', 'exercise', true),
    names.includes('standards.json') ? readJson<StandardsRegistry>(join(path, 'standards.json'), 'standardsRegistry') : undefined,
    names.includes('publication.json') ? readJson<PublicationSelection>(join(path, 'publication.json'), 'publication') : undefined,
    readDirectory(join(path, 'expressions'), '.json', async (file, expressionId) => {
      const expression = await readJson<Expression>(file, 'expression');
      requireMatch(expression.id, expressionId, file);
      requireMatch(expression.languageId, id, file);
      return expression;
    }),
    readDirectory(join(path, 'examples'), '.json', async (file, exampleId) => {
      const example = await readJson<Example>(file, 'example');
      requireMatch(example.id, exampleId, file);
      return example;
    }),
  ]);
  const cards: Card[] = [];
  const groupsPath = join(path, 'groups');
  for (const groupName of await entries(groupsPath, true)) {
    const groupId = validName(groupName, idPattern, groupsPath);
    cards.push(...await readDirectory(join(groupsPath, groupId), '.md', async (file, cardId) => {
      const card = parseCard(await readText(file), file);
      requireMatch(card.id, cardId, file);
      requireMatch(card.languageId, id, file);
      requireMatch(card.groupId, groupId, file);
      return card;
    }));
  }

  const cardLocalizations: CardLocalization[] = [];
  const expressionLocalizations: ExpressionLocalization[] = [];
  const fichasPath = join(path, 'fichas');
  for (const groupName of await entries(fichasPath, true)) {
    const groupId = validName(groupName, idPattern, fichasPath);
    const records = await readDirectory(join(fichasPath, groupId), '.md', async (file, cardId) => {
      const {metadata, body} = frontmatter(await readText(file), file);
      return compactCard(metadata, markdownSections(body, file), profile, groupId, cardId, file);
    });
    for (const record of records) {
      cards.push(record.card);
      expressions.push(...record.expressions);
      examples.push(...record.examples);
      cardLocalizations.push(...record.cardLocalizations);
      expressionLocalizations.push(...record.expressionLocalizations);
    }
  }
  const exampleLocalizations: ExampleLocalization[] = [];
  const mappingNotes: NonNullable<LanguageBundle['mappingNotes']> = {};
  const localesPath = join(path, 'locales');
  for (const language of await entries(localesPath, true)) {
    const locale = validName(language, localePattern, localesPath);
    const folder = join(localesPath, locale);
    const localizedNames = await entries(folder);
    for (const name of localizedNames) {
      if (!['cards', 'expressions', 'examples', 'mapping-notes.json'].includes(name)) {
        throw new ContentError('input', join(folder, name), 'localización ajena al contrato');
      }
    }
    if (localizedNames.includes('mapping-notes.json')) {
      mappingNotes[locale] = await readJson<Record<string, string>>(join(folder, 'mapping-notes.json'), 'ui');
    }
    cardLocalizations.push(...await readDirectory(join(folder, 'cards'), '.md', async (file, cardId) => {
      const localized = parseCardLocalization(await readText(file), file);
      requireMatch(localized.cardId, cardId, file);
      requireMatch(localized.locale, locale, file);
      return localized;
    }));
    expressionLocalizations.push(...await readDirectory(join(folder, 'expressions'), '.json', async (file, expressionId) => {
      const localized = await readJson<ExpressionLocalization>(file, 'expressionLocalization');
      requireMatch(localized.expressionId, expressionId, file);
      requireMatch(localized.locale, locale, file);
      return localized;
    }));
    exampleLocalizations.push(...await readDirectory(join(folder, 'examples'), '.json', async (file, exampleId) => {
      const localized = await readJson<ExampleLocalization>(file, 'exampleLocalization');
      requireMatch(localized.exampleId, exampleId, file);
      requireMatch(localized.locale, locale, file);
      return localized;
    }));
  }
  const bundle: LanguageBundle = {profile, groups, concepts, mappings, cards, expressions, examples,
    sources: [...sources, ...profileSources], audio, exercises,
    ...(standards && {standards}), ...(publication && {publication}),
    cardLocalizations, expressionLocalizations, exampleLocalizations, mappingNotes};
  if (names.includes('course.json') !== names.includes('lessons')) {
    throw new ContentError('input', path, 'un curso requiere course.json y lessons');
  }
  return names.includes('course.json') ? addCourse(path, bundle) : bundle;
}

async function addCourse(path: string, bundle: LanguageBundle): Promise<LanguageBundle> {
  const source = await readJson<CourseSource>(join(path, 'course.json'), 'courseSource');
  const lessons = new Map(await readDirectory(join(path, 'lessons'), '.md',
    async (file, id) => [id, await readText(file)] as const));
  const {course, groupOrder, ...records} = compileCourse(source, lessons, bundle.profile, path);
  const {profile} = bundle;
  return {...bundle, course, profile: {...profile, groupOrder: [...groupOrder, ...profile.groupOrder]},
    groups: [...bundle.groups, ...records.groups],
    mappings: [...bundle.mappings, ...records.mappings],
    cards: [...bundle.cards, ...records.cards],
    expressions: [...bundle.expressions, ...records.expressions],
    exercises: [...bundle.exercises ?? [], ...records.exercises],
    cardLocalizations: [...bundle.cardLocalizations, ...records.cardLocalizations],
    expressionLocalizations: [...bundle.expressionLocalizations, ...records.expressionLocalizations]};
}

export async function readContent(root: string): Promise<EditorialContent> {
  await entries(root);
  const manifest = await readJson<ContentManifest>(join(root, 'manifest.json'), 'manifest');
  const curriculum = join(root, 'curriculum');
  await entries(curriculum);
  const [groups, concepts] = await Promise.all([
    readRecords<Group>(curriculum, 'groups.json', 'group'),
    readRecords<UniversalConcept>(curriculum, 'concepts.json', 'concept'),
  ]);
  const languages: LanguageBundle[] = [];
  const languagesPath = join(root, 'languages');
  for (const name of await entries(languagesPath, true)) {
    languages.push(await readLanguage(join(languagesPath, name), name));
  }
  const ui: EditorialContent['ui'] = {};
  const localesPath = join(root, 'locales');
  for (const name of await entries(localesPath, true)) {
    const locale = validName(name, localePattern, localesPath);
    const folder = join(localesPath, locale);
    await entries(folder);
    ui[locale] = await readJson<Record<string, string>>(join(folder, 'ui.json'), 'ui');
  }
  return {...manifest, groups, concepts, languages, ui};
}

export async function verifyAudioFiles(root: string, content: EditorialContent, published: ReadonlySet<string> = new Set()) {
  const files = new Map<string, Buffer>();
  for (const language of content.languages) {
    for (const [path, bytes] of await verifyLanguageAudioFiles(join(root, 'languages', language.profile.id), language, published)) {
      files.set(path, bytes);
    }
  }
  return files;
}

export async function verifyLanguageAudioFiles(directory: string, {profile, audio}: LanguageBundle,
  published: ReadonlySet<string> = new Set()) {
  const files = new Map<string, Buffer>();
  for (const asset of audio) {
    let path = directory;
    const parts = asset.path.split('/');
    try {
      for (const segment of parts.slice(0, -1)) {
        path = join(path, segment);
        if (!(await lstat(path)).isDirectory()) throw new Error('el directorio debe ser regular');
      }
      path = join(path, parts.at(-1)!);
      if (!(await lstat(path)).isFile()) throw new Error('se requiere un archivo de audio regular');
      const bytes = await readFile(path);
      const digest = createHash('sha256').update(bytes).digest('hex');
      if (digest !== asset.sha256) throw new Error('SHA-256 no coincide');
      if (published.has(`${profile.id}/${asset.id}`)) files.set(publicAudioPath(profile.id, asset), bytes);
    } catch (error) {
      throw new ContentError('asset', path, error instanceof Error ? error.message : String(error));
    }
  }
  return files;
}
