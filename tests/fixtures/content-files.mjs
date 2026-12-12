import {mkdir, writeFile} from 'node:fs/promises';
import {dirname, join} from 'node:path';

export async function writeFixtureFile(path, value) {
  await mkdir(dirname(path), {recursive: true});
  await writeFile(path, Buffer.isBuffer(value) || typeof value === 'string' ? value : JSON.stringify(value));
}

const markdown = (metadata, body = '') => `---\n${JSON.stringify(metadata)}\n---\n${body}`;

export async function writeLanguageFixture(directory, language, media = new Map()) {
  const save = (relative, value) => writeFixtureFile(join(directory, relative), value);
  await Promise.all([
    save('profile.json', language.profile),
    ...['groups', 'concepts', 'mappings', 'sources', 'audio', 'exercises', 'standards', 'publication']
      .filter((key) => language[key] !== undefined).map((key) => save(`${key}.json`, language[key])),
    ...language.cards.map((card) => save(`groups/${card.groupId}/${card.id}.md`, markdown(card))),
    ...language.expressions.map((expression) => save(`expressions/${expression.id}.json`, expression)),
    ...language.examples.map((example) => save(`examples/${example.id}.json`, example)),
    ...language.cardLocalizations.map(({definition, remember, notes, ...metadata}) => {
      const sections = [`## Definition\n\n${definition}`];
      if (remember) sections.push(`## Remember\n\n${remember}`);
      for (const note of notes ?? []) sections.push(`## Note\n\n${note}`);
      return save(`locales/${metadata.locale}/cards/${metadata.cardId}.md`, markdown(metadata, sections.join('\n\n')));
    }),
    ...language.expressionLocalizations.map((entry) => save(`locales/${entry.locale}/expressions/${entry.expressionId}.json`, entry)),
    ...language.exampleLocalizations.map((entry) => save(`locales/${entry.locale}/examples/${entry.exampleId}.json`, entry)),
    ...Object.entries(language.mappingNotes ?? {}).map(([locale, notes]) => save(`locales/${locale}/mapping-notes.json`, notes)),
    ...Array.from(media, ([path, bytes]) => save(path, bytes)),
  ]);
}

export async function writeContentFixture(directory, content) {
  const {schemaVersion, locales, languagePolicy} = content;
  await Promise.all([
    writeFixtureFile(join(directory, 'manifest.json'), {schemaVersion, locales, languagePolicy}),
    writeFixtureFile(join(directory, 'curriculum/groups.json'), content.groups),
    writeFixtureFile(join(directory, 'curriculum/concepts.json'), content.concepts),
    ...content.languages.map((language) => writeLanguageFixture(join(directory, 'languages', language.profile.id), language)),
    ...Object.entries(content.ui).map(([locale, ui]) => writeFixtureFile(join(directory, 'locales', locale, 'ui.json'), ui)),
  ]);
}
