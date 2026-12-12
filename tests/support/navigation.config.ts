import config from '../../docusaurus.config';

const contentDir = process.env.IDIOM_NAVIGATION_FIXTURES;
if (!contentDir) throw new Error('La configuración de prueba necesita fixtures compilados.');
export default {...config, plugins: [['../../plugins/navigation.mts', {siteBase: config.baseUrl, contentDir}]]};
