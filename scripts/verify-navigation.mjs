import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {compileContent} from '../src/domain/content/generate.mts';
import {standardsFixture} from '../tests/fixtures/p10.mjs';
import {fixtureTranslationReleases} from '../tests/support/fixture-translation.mts';
import {resolveSiteSettings} from '../config/site-settings.mts';
import {verifyArtifact} from './content/artifact.mts';

const input = await mkdtemp(join(tmpdir(), 'idiom-nav-fixtures-'));
try {
  const {content, media} = standardsFixture();
  const files = compileContent(content, {includeFixtures: true});
  for (const [path, data] of [...files, ...media]) {
    const file = join(input, path);
    await mkdir(dirname(file), {recursive: true});
    await writeFile(file, data);
  }
  const directory = 'build-navigation';
  const env = {...process.env, NO_UPDATE_NOTIFIER: '1', IDIOM_BASE_URL: '/IDiom/', IDIOM_NAVIGATION_FIXTURES: input,
    DOCUSAURUS_GENERATED_FILES_DIR_NAME: '.docusaurus-navigation', DOCUSAURUS_NO_PERSISTENT_CACHE: '1'};
  const result = spawnSync(process.execPath, [process.env.npm_execpath, 'exec', '--', 'docusaurus', 'build',
    '--config', 'tests/support/navigation.config.ts', '--out-dir', directory], {
    stdio: 'inherit',
    env,
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
  if (result.status === 0) {
    const report = await verifyArtifact({...resolveSiteSettings(env), directory, files, releases: fixtureTranslationReleases});
    console.log(`${directory}: ${report.routes} páginas verificadas, ${report.files} archivos y ${report.bytes} bytes.`);
  }
} finally {
  await rm(input, {recursive: true, force: true});
}
