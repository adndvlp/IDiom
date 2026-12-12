import {createHash} from 'node:crypto';
import {publicAudioPath} from '../../src/domain/audio/assets.mts';
import {readingFixture} from './p05.mjs';

export function testWave() {
  const rate = 8000;
  const samples = rate * 3;
  const bytes = Buffer.alloc(44 + samples * 2);
  bytes.write('RIFF');
  bytes.writeUInt32LE(bytes.length - 8, 4);
  bytes.write('WAVEfmt ', 8);
  bytes.writeUInt32LE(16, 16);
  bytes.writeUInt16LE(1, 20);
  bytes.writeUInt16LE(1, 22);
  bytes.writeUInt32LE(rate, 24);
  bytes.writeUInt32LE(rate * 2, 28);
  bytes.writeUInt16LE(2, 32);
  bytes.writeUInt16LE(16, 34);
  bytes.write('data', 36);
  bytes.writeUInt32LE(samples * 2, 40);
  for (let index = 0; index < samples; index++) {
    const envelope = Math.min(index / 100, (samples - index) / 100, 1);
    bytes.writeInt16LE(Math.round(900 * envelope * Math.sin(index * 440 / rate * 2 * Math.PI)), 44 + index * 2);
  }
  return bytes;
}

export function audioFixture() {
  const content = readingFixture();
  const [language] = content.languages;
  const expression = language.expressions.find(({id}) => id === 'annotated');
  const bytes = testWave();
  const asset = {id: 'fixture-tone', expressionId: expression.id, lang: expression.lang, textRevision: 1, kind: 'generated',
    path: 'media/tone.wav', sha256: createHash('sha256').update(bytes).digest('hex'), voiceId: 'fixture-tone',
    license: 'CC0-1.0', sourceIds: ['source'], verified: true};
  language.profile.voiceLocales = ['zh-CN'];
  language.audio.push(asset);
  expression.audioIds = [asset.id];
  expression.synthesis = {text: '你 好， 12。', review: {reviewer: 'fixture', date: '2026-12-11', evidence: 'Dato de prueba'}};
  language.expressions.find(({id}) => id === 'example-only').synthesis = null;
  return {content, media: new Map([[publicAudioPath(language.profile.id, asset), bytes]])};
}
