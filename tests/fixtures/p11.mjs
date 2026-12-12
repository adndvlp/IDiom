import {createHash} from 'node:crypto';
import {fixture} from './p01.mjs';
import {testWave} from './p06.mjs';

export function pilotCandidateFixture() {
  const content = fixture();
  const [language] = content.languages;
  const [card] = language.cards;
  const [source] = language.sources;
  language.profile = {...language.profile, id: 'zh-hans', tag: 'zh-Hans', script: 'Hans',
    voiceLocales: ['zh-CN'], defaultReadingSystems: ['pinyin'], availableLocales: ['es', 'en']};
  Object.assign(card, {languageId: 'zh-hans', expressionIds: ['sample-a', 'sample-b'], exampleIds: ['sample-example']});
  delete card.exampleException;
  source.evidence = 'Audio sintético para comprobar el contrato de publicación';
  const media = new Map();
  language.expressions = ['sample-a', 'sample-b', 'sample-phrase'].map((id, index) => {
    const text = ['甲', '乙', '甲乙。'][index];
    const bytes = testWave();
    bytes.writeInt16LE(index, 44);
    const asset = {id, expressionId: id, lang: 'zh-CN', textRevision: 1, kind: 'generated', path: `media/${id}.wav`,
      sha256: createHash('sha256').update(bytes).digest('hex'), voiceId: 'test-tone',
      license: 'CC0-1.0', sourceIds: ['source'], verified: true};
    media.set(asset.path, bytes);
    language.audio.push(asset);
    return {id, languageId: 'zh-hans', lang: 'zh-Hans', text, readings: [], audioIds: [id],
      segments: [{id: 'a', text, kind: 'other'}], sourceIds: ['source']};
  });
  language.examples = [{id: 'sample-example', expressionIds: ['sample-phrase'], prerequisiteIds: [], sourceIds: ['source']}];
  language.cardLocalizations = content.locales.map((locale) => ({cardId: card.id, locale, status: 'reviewed', sourceRevision: 1,
    review: card.review, title: locale === 'es' ? 'Muestra sintética' : 'Synthetic sample', definition: 'Fixture.', searchTerms: []}));
  language.expressionLocalizations = content.locales.flatMap((locale) => language.expressions.map(({id}) => ({expressionId: id, locale,
    status: 'reviewed', sourceRevision: 1, review: card.review, naturalTranslation: 'Fixture', glosses: []})));
  language.publication = {version: 1, audioSamples: {expression: 'sample-a',
    phrase: {exampleId: 'sample-example', audioId: 'sample-phrase'}, contrast: ['sample-a', 'sample-b']}};
  return {content, media};
}
