import {fixture} from './p01.mjs';

export function navigationFixture() {
  const data = fixture();
  const [zh] = data.languages;
  const reference = zh.cards[0];
  const expression = zh.expressions[0];
  const cardText = zh.cardLocalizations[0];
  const gloss = zh.expressionLocalizations[0];
  data.groups.push({id: 'other', order: 2});
  const zhId = 'fixture-zh';
  const ruId = 'fixture-ru';
  function populate(target, id, tag, script, text, titles, romanization) {
    target.profile = {...target.profile, id, tag, script, voiceLocales: [], availableLocales: ['es', 'en']};
    target.cards = [{...reference, languageId: id, previousGroupIds: ['previous']}];
    target.expressions = [{...expression, languageId: id, lang: tag, text, readings: romanization ? [{system: 'fixture', value: romanization}] : [],
      segments: [{id: 'a', text, kind: 'word'}]}];
    target.cardLocalizations = titles.map(([locale, title]) => ({...cardText, locale, title,
      definition: locale === 'en' ? 'Test **text**.' : cardText.definition, aliases: ['muestra de navegación']}));
    target.expressionLocalizations = titles.map(([locale, title]) => ({...gloss, locale, naturalTranslation: title, glosses: []}));
  }
  populate(zh, zhId, 'zh-Hans', 'Hans', '你好', [['es', 'Ficha de prueba'], ['en', 'Test entry']], 'nǐ hǎo');
  zh.profile.groupOrder = ['sample', 'other'];
  zh.cards.push(
    {...zh.cards[0], id: 'detail', kind: 'expression', previousGroupIds: []},
    {...zh.cards[0], id: 'other', groupId: 'other', previousGroupIds: []},
    {...zh.cards[0], id: 'retired', kind: 'expression', status: 'retired', replacedBy: 'entry', previousGroupIds: []},
    {...zh.cards[0], id: 'gone', kind: 'expression', status: 'retired', previousGroupIds: []},
    {...zh.cards[0], id: 'draft', kind: 'expression', status: 'draft', previousGroupIds: []},
  );
  zh.cardLocalizations.push(
    {...zh.cardLocalizations[0], cardId: 'detail', title: 'Detalle de prueba'},
    {...zh.cardLocalizations[0], cardId: 'other', title: 'Otro grupo de prueba'},
  );
  const ru = fixture().languages[0];
  populate(ru, ruId, 'ru', 'Cyrl', 'Привет', [['es', 'Equivalente de prueba'], ['en', 'Test equivalent']]);
  ru.cards.push({...ru.cards[0], id: 'variant', kind: 'expression', previousGroupIds: []});
  ru.mappings[0].cardIds.push('variant');
  ru.cardLocalizations.push({...ru.cardLocalizations[0], cardId: 'variant', title: 'Variante de prueba'});
  data.languages.push(ru);
  data.ui = {
    es: {'language.fixture-zh.label': 'Mandarín de prueba', 'language.fixture-ru.label': 'Ruso de prueba',
      'group.sample.label': 'Grupo de prueba', 'group.other.label': 'Otro grupo'},
    en: {'language.fixture-zh.label': 'Mandarin fixture', 'language.fixture-ru.label': 'Russian fixture',
      'group.sample.label': 'Test group', 'group.other.label': 'Other group'},
  };
  return data;
}
