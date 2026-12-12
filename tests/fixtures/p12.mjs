import {fixture} from './p01.mjs';

export function expansionFixture() {
  const content = fixture();
  const [template] = content.languages;
  content.languages = [
    ['fr', 'Latn', 'É 01'],
    ['ru', 'Cyrl', 'Я 02'],
    ['de', 'Latn', 'Ä 03'],
  ].map(([id, script, text]) => {
    const language = structuredClone(template);
    language.profile = {...language.profile, id, tag: id, script, voiceLocales: [], availableLocales: ['es', 'en']};
    language.cards[0].languageId = id;
    language.expressions[0] = {...language.expressions[0], languageId: id, lang: id, text,
      segments: [{id: 'a', text, kind: 'other'}]};
    for (const type of ['cardLocalizations', 'expressionLocalizations']) {
      const [localization] = language[type];
      language[type] = content.locales.map((locale) => ({...localization, locale, ...(type === 'cardLocalizations'
        ? {title: `Fixture ${id} ${locale}`} : {naturalTranslation: `Fixture ${id} ${locale}`, glosses: []})}));
    }
    return language;
  });
  content.languages[2].profile.status = content.languages[2].cards[0].status = 'draft';
  content.languages[1].cardLocalizations.pop();
  const [fr] = content.languages;
  fr.exercises = [{id: 'sample-task', cardId: 'entry', revision: 1, cardRevision: 1,
    expressionRefs: [{id: 'example', revision: 1}], locale: 'es', kind: 'flashcard', status: 'reviewed',
    review: fr.cards[0].review, prompt: 'Fixture.', feedback: 'Fixture.', assessment: 'self',
    acceptedAnswers: ['É 01'], competencyIds: []}];
  return content;
}
