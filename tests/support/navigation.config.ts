import config from '../../docusaurus.config';

const contentDir = process.env.IDIOM_NAVIGATION_FIXTURES;
if (!contentDir) throw new Error('La configuración de prueba necesita fixtures compilados.');
const syntheticDirections = [['es', 'zh-Hans'], ['zh-Hans', 'es'], ['en', 'zh-Hans']];
const fixtureTranslationReleases = syntheticDirections.map(([source, target]) => ({
  source, target, version: '999.0.0.0', platform: 'macOS', mobile: false,
  evidence: 'specs/verification/P08/fixture.md',
}));
export default {...config, plugins: [['../../plugins/navigation.mts', {siteBase: config.baseUrl, contentDir, fixtureTranslationReleases}]]};
