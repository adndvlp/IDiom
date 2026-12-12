import config from '../../docusaurus.config';
import {fixtureTranslationReleases} from './fixture-translation.mts';

const contentDir = process.env.IDIOM_NAVIGATION_FIXTURES;
if (!contentDir) throw new Error('La configuración de prueba necesita fixtures compilados.');
export default {...config, plugins: [['../../plugins/navigation.mts', {siteBase: config.baseUrl, contentDir, fixtureTranslationReleases}]]};
