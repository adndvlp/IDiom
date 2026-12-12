import assert from 'node:assert/strict';
import test from 'node:test';
import {measureTranslation, translationBenchmarkInput} from '../scripts/translation/benchmark.mts';

const input = {
  version: 1,
  source: 'es',
  target: 'zh-Hans',
  text: '🧪'.repeat(100),
  editedText: '🧪'.repeat(99) + '1',
};

test('el benchmark valida la dirección y dos muestras distintas de 100 puntos de código', () => {
  assert.deepEqual(translationBenchmarkInput(input), input);
  for (const change of [
    {source: 'ES'}, {target: 'es'}, {version: 2}, {text: '🧪'.repeat(50)},
    {editedText: input.text}, {text: ' '.repeat(100)}, {review: 'fixture'},
  ]) {
    assert.throws(() => translationBenchmarkInput({...input, ...change}));
  }
});

test('mide diez sesiones frías y calientes, comprueba edición y cancelación y omite los textos', async () => {
  let sessions = 0;
  let disposed = 0;
  let now = 0;
  const factory = () => {
    const number = ++sessions;
    return {
      async prepare(source, target) {
        assert.equal(source, input.source);
        assert.equal(target, input.target);
        now += 100;
      },
      async translate({text}, signal) {
        await Promise.resolve();
        signal.throwIfAborted();
        now += number * 10;
        return {text: text === input.text ? 'synthetic-one' : 'synthetic-two'};
      },
      async dispose() { disposed++; },
    };
  };
  const result = await measureTranslation(input, factory, () => now);
  assert.equal(sessions, 10);
  assert.equal(disposed, 10);
  assert.deepEqual(result.cold, {samples: 10, p50Ms: 150, p95Ms: 200});
  assert.deepEqual(result.warm, {samples: 10, p50Ms: 50, p95Ms: 100});
  assert.equal(result.editedOutputChanged, true);
  assert.equal(result.cancellationObserved, true);
  assert.doesNotMatch(JSON.stringify(result), /🧪|synthetic-one|synthetic-two/);
});

test('libera la sesión al fallar una primera traducción', async () => {
  let disposed = 0;
  await assert.rejects(measureTranslation(input, () => ({
    async prepare() {},
    async translate() { throw new DOMException('', 'NotReadableError'); },
    async dispose() { disposed++; },
  })), {name: 'NotReadableError'});
  assert.equal(disposed, 1);
});
