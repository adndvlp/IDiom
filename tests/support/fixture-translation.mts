import {translationReleases} from '../../src/domain/translation/policy.mts';

export const fixtureTranslationReleases = translationReleases(
  [['es', 'zh-Hans'], ['zh-Hans', 'es'], ['en', 'zh-Hans']].map(([source, target]) => ({
    source, target, version: '999.0.0.0', platform: 'macOS', mobile: false,
    evidence: 'specs/verification/P08/fixture.md',
  })),
);
