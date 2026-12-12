import {audioFixture} from './p06.mjs';

export function contextualFixture() {
  const fixture = audioFixture();
  const [language] = fixture.content.languages;
  const original = language.expressions[0];
  const card = language.cards[0];
  language.expressions.push({...original, id: 'context-alternate', readings: []}, {
    ...original, id: 'context-es', text: '天', readings: [], segments: [{id: 'a', text: '天', kind: 'word'}],
  });
  language.cards.push({...card, id: 'context-alternate', kind: 'expression', previousGroupIds: [], expressionIds: ['context-alternate']},
    {...card, id: 'context-es', kind: 'expression', previousGroupIds: [], expressionIds: ['context-es']});
  for (const locale of ['es', 'en']) {
    const localized = language.cardLocalizations.find((row) => row.locale === locale);
    const meaning = language.expressionLocalizations.find((row) => row.locale === locale);
    const title = locale === 'es' ? 'Sentido de prueba' : 'Test sense';
    language.cardLocalizations.push({...localized, cardId: 'context-alternate', title, aliases: [], searchTerms: ['entrada contextual']});
    language.expressionLocalizations.push({...meaning, expressionId: 'context-alternate', naturalTranslation: title});
    if (locale === 'es') {
      language.cardLocalizations.push({...localized, cardId: 'context-es', title: 'Solo en español', aliases: []});
      language.expressionLocalizations.push({...meaning, expressionId: 'context-es', naturalTranslation: 'Original de prueba'});
    }
  }
  return fixture;
}
