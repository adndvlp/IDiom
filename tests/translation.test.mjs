import assert from 'node:assert/strict';
import test from 'node:test';
import {codePointCount, translationReleases} from '../src/domain/translation/policy.mts';
import {browserTranslation, findBrowserRelease} from '../src/services/translation/browser.mts';

const release = {
  source: 'es', target: 'zh-Hans', platform: 'macOS', mobile: false,
  version: '158.0.8127.108', evidence: 'specs/verification/P08/fixture.md',
};
const identity = {
  platform: release.platform, mobile: false,
  getHighEntropyValues: async () => ({fullVersionList: [{brand: 'Google Chrome', version: release.version}]}),
};
const request = {source: 'es', target: 'zh-Hans', text: '01\n🧪', requestId: 'request-1'};

test('la política valida cada dirección y requiere plataforma, versión exacta y evidencia', async () => {
  const entries = translationReleases([release]);
  assert.equal(await findBrowserRelease(entries, identity, 'es', 'zh-Hans'), release);
  assert.equal(await findBrowserRelease(entries, identity, 'zh-Hans', 'es'), undefined);
  assert.equal(await findBrowserRelease(entries, {...identity, mobile: true}, 'es', 'zh-Hans'), undefined);
  assert.equal(await findBrowserRelease(entries, {...identity, platform: 'Windows'}, 'es', 'zh-Hans'), undefined);
  assert.equal(await findBrowserRelease(entries, {...identity, getHighEntropyValues: async () =>
    ({fullVersionList: [{brand: 'Google Chrome', version: '158.0.8127.109'}]})}, 'es', 'zh-Hans'), undefined);
  assert.equal(await findBrowserRelease(entries, {...identity, getHighEntropyValues: async () =>
    ({fullVersionList: [{brand: 'Google Chrome', version: release.version}, {brand: 'Other Browser', version: release.version}]})}, 'es', 'zh-Hans'), undefined);
  assert.throws(() => translationReleases([release, {...release, evidence: 'specs/verification/P08/second.md'}]));
  for (const invalid of [{source: 'zh-hans'}, {target: release.source}, {version: '158'}, {platform: ''},
    {mobile: 'false'}, {evidence: ''}, {pivot: 'zh-Hans'}, {provider: 'remote'}]) {
    assert.throws(() => translationReleases([{...release, ...invalid}]));
  }
  assert.throws(() => translationReleases([null]));
  assert.equal(codePointCount('a\n𠀀🧪e\u0301'), 6);
});

test('el adaptador prepara solo con llamada explícita y devuelve texto y procedencia nativa', async () => {
  const calls = [];
  const provider = browserTranslation(release, {
    async availability(pair) {
      calls.push(['probe', pair]);
      return 'downloadable';
    },
    async create({sourceLanguage, targetLanguage, monitor}) {
      calls.push(['prepare', {sourceLanguage, targetLanguage}]);
      const events = new EventTarget();
      monitor(events);
      events.dispatchEvent(Object.assign(new Event('downloadprogress'), {loaded: 0.3, total: 1, lengthComputable: true}));
      return {
        sourceLanguage, targetLanguage,
        async translate(text) { calls.push(['translate', text]); return '<b>result</b>'; },
        destroy() { calls.push(['destroy']); },
      };
    },
  });
  const {signal} = new AbortController();
  assert.equal(await provider.availability(...['es', 'zh-Hans']), 'download-required');
  assert.equal(await provider.availability('zh-Hans', 'es'), 'disabled');
  await assert.rejects(provider.translate(request, signal));
  assert.deepEqual(calls, [['probe', {sourceLanguage: 'es', targetLanguage: 'zh-Hans'}]]);
  const progress = [];
  await provider.prepare('es', 'zh-Hans', signal, (...value) => progress.push(value));
  assert.deepEqual(progress, [[0.3, 1]]);
  assert.equal(await provider.availability('es', 'zh-Hans'), 'ready');
  await assert.rejects(provider.translate({...request, text: '🧪'.repeat(2001)}, signal));
  await assert.rejects(provider.translate({...request, text: '\n '}, signal));
  await assert.rejects(provider.translate({...request, source: 'fr'}, signal));
  assert.deepEqual(await provider.translate(request, signal), {
    source: request.source, target: request.target, requestId: request.requestId,
    text: '<b>result</b>', provider: provider.info, machine: true,
  });
  await provider.dispose();
  await provider.dispose();
  assert.deepEqual(calls.slice(1), [
    ['prepare', {sourceLanguage: 'es', targetLanguage: 'zh-Hans'}], ['translate', request.text], ['destroy'],
  ]);
});

test('el adaptador descarta sesiones canceladas, respuestas tardías y cambios de variante', async () => {
  let finishPrepare;
  let finishTranslation;
  let destroyed = 0;
  const session = {sourceLanguage: 'es', targetLanguage: 'zh-Hans',
    translate: () => new Promise((resolve) => { finishTranslation = resolve; }),
    destroy: () => { destroyed++; },
  };
  const provider = browserTranslation(release, {
    availability: async () => 'available',
    create: () => new Promise((resolve) => { finishPrepare = resolve; }),
  });
  const cancelled = new AbortController();
  const pending = provider.prepare('es', 'zh-Hans', cancelled.signal, () => {});
  cancelled.abort();
  finishPrepare(session);
  await assert.rejects(pending, {name: 'AbortError'});
  assert.equal(destroyed, 1);
  const {signal} = new AbortController();
  const different = provider.prepare('es', 'zh-Hans', signal, () => {});
  finishPrepare({...session, targetLanguage: 'zh-Hant'});
  await assert.rejects(different, {name: 'NotSupportedError'});
  assert.equal(destroyed, 2);
  const prepared = provider.prepare('es', 'zh-Hans', signal, () => {});
  finishPrepare(session);
  await prepared;
  const translation = provider.translate(request, signal);
  await provider.dispose();
  finishTranslation('outdated');
  await assert.rejects(translation, {name: 'AbortError'});
  assert.equal(destroyed, 3);
});

test('el adaptador conserva la distinción de disponibilidad, permiso y error', async () => {
  for (const [native, expected] of [['available', 'ready'], ['downloadable', 'download-required'],
    ['downloading', 'download-required'], ['unavailable', 'unsupported'], ['unrecognized', 'unsupported']]) {
    const provider = browserTranslation(release, {availability: async () => native, create: async () => assert.fail()});
    assert.equal(await provider.availability('es', 'zh-Hans'), expected);
  }
  assert.equal(await browserTranslation(release).availability('es', 'zh-Hans'), 'unsupported');
  for (const [name, capability] of [['NotAllowedError', 'unsupported'], ['OperationError', 'error']]) {
    const provider = browserTranslation(release, {
      availability: async () => { throw new DOMException('', name); },
      create: async () => assert.fail(),
    });
    assert.equal(await provider.availability('es', 'zh-Hans'), capability);
  }
});
