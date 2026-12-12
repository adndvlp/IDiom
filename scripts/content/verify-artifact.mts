import {readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {publishedTranslationReleases} from '../../config/translation-releases.mts';
import {resolveSiteSettings} from '../../config/site-settings.mts';
import {navigationInputs} from '../../plugins/navigation-data.mts';
import {translationReleases} from '../../src/domain/translation/policy.mts';
import {verifyArtifact} from './artifact.mts';

const generated = 'src/generated/content';
const manifest = await readFile(join(generated, 'manifest.json'), 'utf8');
const {locales} = JSON.parse(manifest) as {locales: string[]};
const inputs = new Set(locales.flatMap(navigationInputs));
const files = new Map(await Promise.all([...inputs].map(async (path) =>
  [path, path === 'manifest.json' ? manifest : await readFile(join(generated, path), 'utf8')] as const)));
const directory = process.env.IDIOM_OUTPUT_DIR ?? 'build';
const {routes, files: count, bytes} = await verifyArtifact({
  ...resolveSiteSettings(process.env), directory, files, releases: translationReleases(publishedTranslationReleases),
});
console.log(`${directory}: ${routes} páginas verificadas, ${count} archivos y ${bytes} bytes.`);
