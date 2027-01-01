import assert from 'node:assert/strict';
import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import test from 'node:test';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {compileCourse} from '../scripts/content/course.mts';
import {readLanguage} from '../scripts/content/input.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {evaluateExercise} from '../src/learning/exercises.mts';
import {course, digest, greetings, lessons, names, profile} from './fixtures/p16.mjs';

const compile = (change = () => {}, sources = lessons()) => {
  const input = course();
  change(input);
  return compileCourse(input, sources, profile, 'content/languages/fixture-zh');
};
const rejects = (code, changes, change) => assert.throws(() => compile(change, lessons(changes)), (error) => error.code === code,
  `se esperaba ${code}`);
const byText = (bundle, text) => bundle.expressions.find((row) => row.text === text);
const localized = (bundle, text, locale = 'es') =>
  bundle.expressionLocalizations.find((row) => row.expressionId === byText(bundle, text).id && row.locale === locale);

test('una palabra se compila con su lectura, sus partes y su traducción', () => {
  const bundle = compile();
  const hello = byText(bundle, '你好');
  assert.deepEqual(hello.segments.map(({text}) => text), ['你', '好']);
  assert.deepEqual(hello.readings.map(({value}) => value), ['nǐ hǎo', 'nǐ', 'hǎo']);
  assert.equal(localized(bundle, '你好').naturalTranslation, 'hola');
  assert.deepEqual(localized(bundle, '你好', 'en').glosses.map(({text}) => text), ['you', 'well']);
  assert.equal(byText(bundle, '女儿').readings[0].value, "nǚ'ér");
  assert.equal(localized(bundle, '好').naturalTranslation, 'bien, bueno');
});

test('una frase toma lecturas y glosas de las palabras ya definidas y admite precisarlas', () => {
  const bundle = compile();
  const question = byText(bundle, '你叫什么名字？');
  assert.equal(question.readings[0].value, 'Nǐ jiào shénme míngzi?');
  assert.deepEqual(question.segments.map(({kind}) => kind), ['word', 'word', 'word', 'word', 'punctuation']);
  assert.deepEqual(localized(bundle, '你叫什么名字？').glosses.map(({text}) => text), ['tú', 'te llamas', 'qué', 'nombre']);
  assert.deepEqual(localized(bundle, '我叫安娜。', 'en').glosses.map(({text}) => text), ['I', 'to be called', 'Anna']);
  assert.deepEqual(localized(bundle, '你女儿好吗？').glosses.map(({text, kind}) => [text, kind]),
    [['tú', 'meaning'], ['hija', 'meaning'], ['bien', 'meaning'], ['¿…?', 'function']]);
});

test('el pinyin de una frase empieza en mayúscula y el de un fragmento sin punto final, no', () => {
  const bundle = compile(undefined, lessons({greetings: greetings.replace('| li | 安娜 好 。 | Ana está bien. | Anna is well. |',
    '| li | 你 女儿 | tu hija | your daughter |')}));
  assert.equal(byText(bundle, '你叫什么名字？').readings[0].value, 'Nǐ jiào shénme míngzi?');
  assert.equal(byText(bundle, '你女儿').readings[0].value, "nǐ nǚ'ér");
});

test('una cita después de dos puntos empieza en mayúscula en pinyin', () => {
  const bundle = compile(undefined, lessons({greetings: greetings.replace('| li | 安娜 好 。 | Ana está bien. | Anna is well. |',
    '| li | 安娜 ： “ 你 女儿 好 。 ” | Ana: «Tu hija está bien». | Anna: “Your daughter is well.” |')}));
  assert.equal(byText(bundle, '安娜：“你女儿好。”').readings[0].value, "Ānnà: \"Nǐ nǚ'ér hǎo.\"");
});

test('la lección ordena sus fichas, conserva identidades y declara las retiradas', () => {
  const bundle = compile();
  assert.deepEqual(bundle.course.levels[0].units[0].lessons.map(({id, cardIds}) => [id, cardIds]),
    [['greetings', ['greetings-words', 'hello', 'greetings-dialogue']], ['names', ['names-words', 'ask-name', 'names-dialogue']]]);
  assert.deepEqual(bundle.groupOrder, ['greetings', 'names']);
  const card = bundle.cards.find(({id}) => id === 'hello');
  assert.deepEqual([card.kind, card.groupId, card.revision, card.previousGroupIds, card.conceptIds],
    ['rule', 'greetings', 2, ['hello-world'], ['hello-world/greet-and-ask-wellbeing']]);
  assert.deepEqual(bundle.mappings, [{conceptId: 'hello-world/greet-and-ask-wellbeing', relation: 'direct', cardIds: ['hello']}]);
  assert.equal(bundle.cardLocalizations.find((row) => row.cardId === 'hello' && row.locale === 'en').definition, 'Say who you greet and add 好.');
  const retired = bundle.cards.find(({id}) => id === 'old-hello');
  assert.deepEqual([retired.status, retired.replacedBy, retired.groupId], ['retired', 'hello', 'hello-world']);
});

test('un diálogo conserva la línea repetida y su hablante', () => {
  const bundle = compile();
  const card = bundle.cards.find(({id}) => id === 'greetings-dialogue');
  const greeting = byText(bundle, '你好！').id;
  assert.deepEqual(card.lines.slice(0, 2), [{expressionId: greeting, speaker: 'ana'}, {expressionId: greeting, speaker: 'li'}]);
  assert.equal(card.expressionIds.length, 3);
  assert.deepEqual(bundle.cardLocalizations.find((row) => row.cardId === card.id && row.locale === 'en').speakers, {ana: 'Anne', li: 'Li'});
});

test('la práctica se deriva de la lección y cada ejercicio tiene una solución', () => {
  const bundle = compile();
  const of = (kind, card) => bundle.exercises.filter((row) => row.kind === kind && row.cardId === card && row.locale === 'es');
  const meanings = of('choice', 'greetings-words');
  assert.equal(meanings.length, 4, 'los nombres propios y las partículas no se preguntan');
  const hello = meanings.find(({prompt}) => prompt.includes('你好'));
  assert.deepEqual([hello.acceptedAnswers, hello.distractors.length], [['hola'], 3]);
  const [gap] = of('choice', 'hello');
  assert.match(gap.prompt, /你女儿___吗？/);
  assert.deepEqual([gap.acceptedAnswers, gap.distractors], [['好'], ['吗']]);
  const [order] = of('order', 'hello');
  assert.notDeepEqual(order.tokens, ['你', '女儿', '好', '吗']);
  assert.equal(order.acceptedOrders[0].map((index) => order.tokens[index]).join(''), '你女儿好吗');
  assert.deepEqual(evaluateExercise({...order, answerLang: 'zh-Hans'}, '你女儿好吗'), {mode: 'graded', correct: true});
  assert.deepEqual(compile().exercises, bundle.exercises, 'el orden es estable');
});

test('las reglas del curso rechazan contenido que el alumno no puede seguir', () => {
  rejects('course/unknown', {greetings: greetings.replace('安娜 好 。', '我 好 。')});
  rejects('course/unknown', {names: names.replace('我 叫=me_llamo 安娜', '我 是 安娜')});
  rejects('course/word', {names: names.replace('| 名字 | míngzi | nombre | name | noun | |', '| 名字 | míngzi | nombre | name | noun | |\n| 好 | hǎo | bien | good | adjective | |')});
  rejects('course/unused', {names: names.replace('你 叫=te_llamas/are_called 什么 名字 ？', '你 叫=te_llamas 什么 ？')});
  rejects('course/repeat', {names: names.replace('我 叫=me_llamo 安娜 。 | Me llamo Ana. | My name is Anna.',
    '你 叫=te_llamas/are_called 什么 名字 ？ | ¿Cómo te llamas? | What is your name?')});
  rejects('course/writing', {greetings: greetings.replace('writing: 你', 'writing: 叫')});
  rejects('course/writing', {names: names.replace('writing: 叫', 'writing: 叫你')});
  rejects('course/shape', {names: names.slice(0, names.indexOf('## dialogue'))});
  rejects('course/title', {names: names.replace('Nombres', 'Saludos')});
  const load = Array.from({length: 21}, (_, index) => `| 词${String.fromCodePoint(0x4e00 + index)} | cí | p${index} | w${index} | noun | |`).join('\n');
  rejects('course/load', {names: names.replace('| 我 | wǒ', `${load}\n| 我 | wǒ`)});
});

test('dos palabras que se escriben igual conservan cada una su lectura, su glosa y su identidad', () => {
  const twins = names
    .replace('| +没 |', '| 花 | huā | gastar | spend | verb | |\n| 花2 | huā | flor | flower | noun | |\n| 你2 | nì | cansar | tire | verb | |\n| +没 |')
    .replace('| ana | 我 叫=me_llamo', '| li | 我 花 [花2/好] 。 | Gasto en flores. | I spend on flowers. |\n| li | 我 你2 你 。 | Te canso. | I tire you. |\n| ana | 我 叫=me_llamo');
  const bundle = compile(undefined, lessons({names: twins}));
  const spend = byText(bundle, '我花花。');
  assert.equal(spend.readings[0].value, 'Wǒ huā huā.');
  assert.deepEqual(spend.segments.map(({text}) => text), ['我', '花', '花', '。']);
  assert.deepEqual(localized(bundle, '我花花。').glosses.map(({text}) => text), ['yo', 'gastar', 'flor']);
  assert.equal(byText(bundle, '我你你。').readings[0].value, 'Wǒ nì nǐ.');
  assert.ok(!JSON.stringify(bundle).includes('花2') && !JSON.stringify(bundle).includes('你2'), 'el número no se publica');

  const words = bundle.expressions.filter(({text}) => text === '花');
  assert.equal(new Set(words.map(({id}) => id)).size, 2);
  const [known, added] = ['你', '花'].map((text) => compile(undefined, lessons({names: twins.replace(/^\| (花2|你2) .*\n/gm, '')
    .replace(/^\| li \| 我 (花|你2) .*\n/gm, '').replace('你 叫=te_llamas/are_called 什么 名字 ？', '你 叫=te_llamas/are_called 什么 名字 花 ？')}))
    .expressions.find((row) => row.text === text).id);
  assert.ok(bundle.expressions.some(({id}) => id === known) && words.some(({id}) => id === added), 'la primera conserva su identidad');

  const gap = bundle.exercises.find(({kind, prompt, locale}) => kind === 'choice' && locale === 'es' && prompt.includes('我花___'));
  assert.deepEqual([gap.acceptedAnswers, gap.distractors], [['花'], ['好']]);
  const meanings = bundle.exercises.filter(({cardId, locale, prompt}) => cardId === 'names-words' && locale === 'es' && prompt.includes('花'));
  assert.deepEqual(meanings.map(({acceptedAnswers}) => acceptedAnswers), [['gastar'], ['flor']]);
  assert.ok(meanings.every(({distractors}) => !distractors.includes('flor') && !distractors.includes('gastar')), 'la otra acepción no es una opción falsa');

  rejects('course/word', {names: names.replace('| 名字 |', '| 名2 | míng | fama | fame | noun | |\n| 名字 |')});
  rejects('course/word', {names: twins.replace('| 花2 |', '| 花3 |').replace('花2/好', '花3/好')});
  rejects('course/word', {names: twins.replace('| 花2 |', '| 花 |')});
  rejects('course/unused', {names: twins.replace('[花2/好]', '花')});
  rejects('markdown', {names: twins.replace('[花2/好]', '[花2/花]')});
});

test('una lectura que se enseña después se puede adelantar si la frase trae su glosa', () => {
  const later = names.replace('| +没 |', '| 你2 | nì | cansar | tire | verb | |\n| +没 |')
    .replace('| ana | 我 叫=me_llamo', '| li | 我 你2 你 。 | Te canso. | I tire you. |\n| ana | 我 叫=me_llamo');
  const early = (token) => greetings.replace('安娜 好 。 | Ana está bien. | Anna is well. |', `安娜 ${token} 。 | Ana cansa. | Anna is tiring. |`);
  const bundle = compile(undefined, lessons({greetings: early('你2=cansa/tires'), names: later}));
  assert.equal(byText(bundle, '安娜你。').readings[0].value, 'Ānnà nì.');
  assert.deepEqual(localized(bundle, '安娜你。', 'en').glosses.map(({text}) => text), ['Anna', 'tires']);

  for (const token of ['你2', '你2=cansa', '我=yo/I']) rejects('course/unknown', {greetings: early(token), names: later});
});

test('la cobertura cuenta las palabras que se escriben igual con sus caracteres reales', () => {
  const twins = names.replace('| +没 |', '| 花 | huā | gastar | spend | verb | |\n| 花2 | huā | flor | flower | noun | |\n| +没 |')
    .replace('| ana | 我 叫=me_llamo', '| li | 我 花 花2 。 | Gasto en flores. | I spend on flowers. |\n| ana | 我 叫=me_llamo');
  const official = ['你好', '你', '好', '吗', '女儿', '我', '叫', '什么', '名字', '花', '花'];
  const complete = (words) => (input) => Object.assign(input.levels[0], {complete: true,
    target: {words: words.length, characters: 9, writing: 2, wordsSha256: digest(words), writingSha256: digest(['你', '叫'])}});
  rejects('course/coverage', {names: twins}, complete(official.slice(1)));
  rejects('course/coverage', {names: twins}, complete([...official.slice(0, -1), '花2']));
  assert.throws(() => compile(complete(official), lessons({names: twins})), (error) => error.code === 'course/unused' && /花/.test(error.message),
    'cada una necesita dos frases');
});

test('una frase corta puede repetirse solo con la misma traducción', () => {
  rejects('course/repeat', {names: names.replace('我 叫=me_llamo 安娜 。 | Me llamo Ana.', '我 叫=me_llamo 安娜 。 | Me llamo Ana. | My name is Anna. |\n| li | 你好 ！ | Buenas.')});
  assert.doesNotThrow(() => compile(undefined, lessons({names: names.replace('| ana | 我 叫', '| li | 你好 ！ | ¡Hola! | Hello! |\n| ana | 我 叫')})));
});

test('una ficha de escritura presenta caracteres que ninguna palabra del nivel contiene', () => {
  const later = `## script later-characters

- es: Más caracteres
- en: More characters

### es

Se usan en el nivel siguiente.

### en

They are used in the next level.

| text | reading | es | en | pos | parts |
| --- | --- | --- | --- | --- | --- |
| 长 | cháng | largo | long | adjective | |
`;
  const written = names.replace('writing: 叫', 'writing: 叫长');
  rejects('course/writing', {names: written});
  const bundle = compile(undefined, lessons({names: `${written}\n${later}`}));
  assert.equal(bundle.course.levels[0].units[0].lessons[1].writing, '叫长');
});

test('un nivel completo contiene todo su temario y puede enseñar más', () => {
  const words = ['你好', '你', '好', '吗', '女儿', '我', '叫', '什么', '名字'];
  const complete = (input, list, characters = '你叫') => Object.assign(input.levels[0], {complete: true, target: {...input.levels[0].target,
    words: list.length, wordsSha256: digest(list), writing: characters.length, writingSha256: digest(characters)}});
  assert.throws(() => compile((input) => complete(input, words)), (error) => error.code === 'course/unused' && /我|叫|什么|名字/.test(error.message));
  const reused = {names: names.replace('| ana | 我 叫', '| li | 我 女儿 叫=se_llama 什么 名字 ？ | ¿Cómo se llama mi hija? | What is my daughter called? |\n' +
    '| li | 你好 ， 女儿 ！ | ¡Hola, hija! | Hello, daughter! |\n| ana | 我 叫')};
  assert.doesNotThrow(() => compile((input) => complete(input, words), lessons(reused)));
  rejects('course/coverage', reused, (input) => complete(input, [...words.slice(1), '她']));
  rejects('course/coverage', reused, (input) => complete(input, words.slice(1)));
  const more = {names: reused.names.replace('| 我 | wǒ', '| +茶 | chá | té | tea | noun | |\n| 我 | wǒ')};
  assert.doesNotThrow(() => compile((input) => complete(input, words), lessons(more)), 'las palabras de apoyo amplían el temario');
  rejects('course/coverage', reused, (input) => complete(input, words, '你叫长'));
  rejects('course/coverage', reused, (input) => complete(input, words, '你长'));
  const bundle = compile((input) => complete(input, words), lessons(reused));
  assert.deepEqual(bundle.course.levels[0].target, {words: 9, characters: 9, writing: 2}, 'las huellas no se publican');
});

test('una palabra propia del curso pasa a ser oficial en un nivel posterior sin cambiar su enlace', () => {
  const later = names.replaceAll('names', 'later').replace('title: {es: Nombres, en: Nombres}', 'title: {es: Más, en: More}').replace('writing: 叫\n', '')
    .replace('ask-name', 'later-rule').replace(/\| 我 \| wǒ[^]*?\| \+没 .*\n/, '| 她 | tā | ella | she | pronoun | |\n')
    .replace('| 你 叫=te_llamas/are_called 什么 名字 ？ | ¿Cómo te llamas? | What is your name? |', '| 她 没 名字 ！ | No tiene nombre. | She has no name. |')
    .replace('| ana | 我 叫=me_llamo 安娜 。 | Me llamo Ana. | My name is Anna. |', '| ana | 她 没 女儿 。 | No tiene hija. | She has no daughter. |');
  const second = (adopts, list = ['她', '没']) => (input) => {
    input.levels[1] = {...input.levels[1], complete: true, adopts,
      target: {words: list.length, characters: 2, writing: 0, wordsSha256: digest(list), writingSha256: digest([])},
      units: [{id: 'more', label: {es: 'Más', en: 'More'}, lessons: ['later']}]};
  };
  const own = byText(compile(), '没');
  const bundle = compile(second(['没']), lessons({later}));
  assert.equal(byText(bundle, '没').id, own.id);
  assert.deepEqual(bundle.cards.filter(({expressionIds}) => expressionIds.includes(own.id)).map(({id}) => id), ['names-words'], 'se presenta una sola vez');
  assert.ok(!('adopts' in bundle.course.levels[1]), 'la lista es una regla de edición y no se publica');

  rejects('course/coverage', {later}, second([]));
  rejects('course/coverage', {later}, second(['没'], ['她']));
  rejects('course/adopts', {later}, second(['名字'], ['她', '名字']));
  rejects('course/adopts', {later}, second(['茶'], ['她', '茶']));
  rejects('course/adopts', {later}, second(['没', '没'], ['她', '没', '没']));
  rejects('course/adopts', {later: later.replace('| 她 | tā', '| +茶 | chá | té | tea | noun | |\n| 她 | tā')}, second(['茶'], ['她', '茶']));
  assert.throws(() => compile(second(['没']), lessons({later: later.replace('她 没 名字', '她 叫 名字').replace('她 没 女儿', '她 叫 女儿')})),
    (error) => error.code === 'course/unused' && /没/.test(error.message), 'el nivel que la recoge tiene que usarla');
});

test('un error indica el archivo y la línea', () => {
  const line = greetings.split('\n').findIndex((text) => text.includes('安娜 好 。')) + 1;
  assert.throws(() => compile(undefined, lessons({greetings: greetings.replace('安娜 好 。', '名字 好 。')})),
    (error) => error.message.includes(`lessons/greetings.md:${line}`) && error.message.includes('names'));
});

test('una lección sin revisión queda en borrador y no es pública', () => {
  const bundle = compile(undefined, lessons({names: names.replace('status: published\n', '').replace(/review:.*\n/, '')}));
  assert.equal(bundle.cards.find(({id}) => id === 'ask-name').status, 'draft');
  assert.ok(bundle.exercises.filter(({cardId}) => cardId === 'ask-name' || cardId === 'names-words').every(({status}) => status === 'draft'));
});

async function published(t, sources = lessons()) {
  const root = await mkdtemp(join(tmpdir(), 'idiom-course-'));
  t.after(() => rm(root, {recursive: true, force: true}));
  const files = {'profile.json': JSON.stringify(profile), 'course.json': JSON.stringify(course()),
    'sources.json': JSON.stringify([{id: 'fixture-source', title: 'Fuente', checkedAt: '2026-12-23', scope: 'Prueba', evidence: 'Prueba'}])};
  for (const [id, text] of sources) files[`lessons/${id}.md`] = text;
  for (const [name, text] of Object.entries(files)) {
    await mkdir(dirname(join(root, name)), {recursive: true});
    await writeFile(join(root, name), text);
  }
  const language = await readLanguage(root, 'fixture-zh');
  const content = {schemaVersion: 1, locales: ['es', 'en'], groups: [{id: 'hello-world', order: 1}],
    concepts: [{id: 'greet-and-ask-wellbeing', groupId: 'hello-world', prerequisites: [], order: 1, kind: 'expression', intent: 'Saludar'}],
    languages: [language], ui: {es: {}, en: {}}};
  return compileContent(content, {includeFixtures: true});
}

test('el curso compilado llega a la navegación con niveles, lecciones y redirecciones', async (t) => {
  const files = await published(t);
  const manifest = JSON.parse(files.get('manifest.json'));
  const paths = Object.fromEntries(manifest.routes.map((route) => [route.path, route]));
  assert.deepEqual([paths['/apuntes/fixture-zh/hello-world/hello/'].kind, paths['/apuntes/fixture-zh/hello-world/hello/'].to],
    ['redirect', '/apuntes/fixture-zh/greetings/hello/']);
  assert.equal(paths['/apuntes/fixture-zh/hello-world/old-hello/'].to, '/apuntes/fixture-zh/greetings/hello/');

  const {routes} = buildNavigation(files, 'en', '/en/', '/');
  const {language} = routes.find(({kind}) => kind === 'language');
  assert.deepEqual(language.course.levels.map(({label, units}) => [label, units.map(({label: unit, lessons: ids}) => [unit, ids])]),
    [['Level 1', [['Meeting', ['greetings', 'names']]]], ['Level 2', []]]);
  assert.deepEqual(language.groups.map(({id, label, goal, writing}) => [id, label, goal, writing]),
    [['greetings', 'Saludos', 'Goal of Saludos.', '你'], ['names', 'Nombres', 'Goal of Nombres.', '叫']]);
  assert.deepEqual(language.groups[0].cards.map(({title}) => title), ['Words', 'Person + 好', 'At the door']);
  assert.deepEqual(routes.filter(({path}) => path === '/en/apuntes/fixture-zh/hello-world/'),
    [{kind: 'redirect', path: '/en/apuntes/fixture-zh/hello-world/', to: '/en/apuntes/fixture-zh/'}]);
  const dialogue = routes.find((route) => route.kind === 'card' && route.card.key === 'fixture-zh/greetings-dialogue');
  assert.deepEqual(dialogue.lines.map(({speaker}) => speaker), ['Anne', 'Li', 'Anne', 'Li']);
  assert.equal(dialogue.cardKind, 'dialogue');
  assert.equal(dialogue.practice, undefined);
  assert.equal(routes.find((route) => route.kind === 'card' && route.card.key === 'fixture-zh/hello').practice, true);
});

test('una lección en borrador no aparece en el curso público', async (t) => {
  const files = await published(t, lessons({names: names.replace('status: published\n', '').replace(/review:.*\n/, '')}));
  const manifest = JSON.parse(files.get('manifest.json'));
  assert.deepEqual(manifest.courses['fixture-zh'].levels[0].units[0].lessons.map(({id}) => id), ['greetings']);
  assert.ok(manifest.routes.every(({path}) => !path.includes('/names/')));
});
