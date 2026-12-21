import assert from 'node:assert/strict';
import {test} from 'node:test';
import {eligibleVoices} from '../src/domain/audio/voices.mts';
import {createPlaybackController} from '../src/services/audio/playback.mts';
import {compileContent} from '../src/domain/content/generate.mts';
import {validateContent} from '../src/domain/content/validate.mts';
import {buildNavigation} from '../plugins/navigation-data.mts';
import {audioFixture} from './fixtures/p06.mjs';

test('solo admite voces locales exactas o variantes compatibles declaradas', () => {
  const voices = [
    {lang: 'zh-Hans', voiceURI: 'remote', localService: false},
    {lang: 'zh-TW', voiceURI: 'tw', localService: true},
    {lang: 'zh_CN', voiceURI: 'cn', localService: true},
    {lang: 'zh-Hans', voiceURI: 'hans', localService: true},
    {lang: 'en-US', voiceURI: 'en', localService: true},
  ];
  assert.deepEqual(eligibleVoices(voices, 'zh-Hans', 'Hans', ['zh-TW', 'zh-CN']).map(({voiceURI}) => voiceURI), ['hans', 'cn']);
  assert.deepEqual(eligibleVoices(voices, 'zh-Hans-SG', 'Hans', ['zh-CN']), []);
  assert.deepEqual(eligibleVoices(voices, 'zh-Hant', 'Hant', ['zh-TW']).map(({voiceURI}) => voiceURI), ['tw']);
});

test('las voces en línea solo entran con consentimiento y después de las locales', () => {
  const voices = [
    {lang: 'zh-CN', voiceURI: 'online', localService: false},
    {lang: 'zh-CN', voiceURI: 'local', localService: true},
    {lang: 'en-US', voiceURI: 'online-en', localService: false},
  ];
  assert.deepEqual(eligibleVoices(voices, 'zh-Hans', 'Hans', ['zh-CN']).map(({voiceURI}) => voiceURI), ['local']);
  assert.deepEqual(eligibleVoices(voices, 'zh-Hans', 'Hans', ['zh-CN'], {online: true}).map(({voiceURI}) => voiceURI),
    ['local', 'online']);
});

const file = {kind: 'file', url: '/media/test.wav', lang: 'es', origin: 'recorded'};
const device = {kind: 'device', voice: {lang: 'es-MX'}, text: 'Muestra'};

test('las variantes y la revisión limitan qué audio acompaña al original', () => {
  const {content, media} = audioFixture();
  const [language] = content.languages;
  const audio = language.audio[0];
  const expression = language.expressions.find(({id}) => id === audio.expressionId);
  const files = compileContent(content, {includeFixtures: true});
  const {audio: compiled, expressions} = JSON.parse(files.get('originals.json'));
  assert.deepEqual(Object.values(compiled).map(({path}) => path), [...media.keys()]);
  for (const mount of ['/', '/IDiom/']) {
    const {routes, audio: published} = buildNavigation(files, 'en', `${mount}en/`, mount);
    const page = routes.find((route) => route.card?.key === 'fixture-zh/render');
    assert.equal(page.expressions.annotated.audio[0].path, mount + published[0][0]);
  }
  assert.equal(expressions['fixture-zh/annotated'].synthesisText, '你 好， 12。');
  assert.equal(expressions['fixture-zh/example-only'].synthesisText, null);
  assert.equal(expressions['fixture-zh/annotated'].synthesis, undefined);
  audio.lang = 'zh-TW';
  assert.throws(() => validateContent(content), /variante de la expresión/);
  audio.lang = 'zh-Hans';
  expression.synthesis.text = 'nǐ hǎo';
  assert.throws(() => validateContent(content), /escritura han/);
});

test('un error de archivo puede iniciar voz local y el fin limpia el estado', async () => {
  const states = [];
  const controller = createPlaybackController(async (source, rate, signal, onPlaying) => {
    assert.equal(rate, 0.75);
    assert.equal(signal.aborted, false);
    if (source === file) throw new Error('unavailable');
    onPlaying();
  }, (state) => states.push(state));
  await controller.toggle('entry', [file, device], 0.75);
  assert.deepEqual(states.map((state) => state && [state.status, state.origin]), [
    ['loading', 'recorded'], ['loading', 'device'], ['playing', 'device'], undefined,
  ]);
});

test('otra expresión interrumpe y los eventos anteriores no cambian el estado nuevo', async () => {
  const states = [];
  const attempts = [];
  const controller = createPlaybackController((_source, _rate, signal, onPlaying) => new Promise((resolve) => {
    attempts.push({signal, onPlaying, resolve});
  }), (state) => states.push(state));
  const old = controller.toggle('old', [file, device], 1);
  const current = controller.toggle('current', [device], 1);
  assert.equal(attempts[0].signal.aborted, true);
  attempts[0].onPlaying();
  attempts[0].resolve();
  await old;
  assert.equal(states.at(-1).controlId, 'current');
  await controller.toggle('current', [device], 1);
  assert.equal(attempts[1].signal.aborted, true);
  attempts[1].resolve();
  await current;
  assert.equal(states.at(-1), undefined);
});
