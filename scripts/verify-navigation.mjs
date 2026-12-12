import {spawnSync} from 'node:child_process';
import {mkdir, mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {dirname, join} from 'node:path';
import {compileContent} from '../src/domain/content/generate.mts';
import {contextualFixture} from '../tests/fixtures/p07.mjs';

const input = await mkdtemp(join(tmpdir(), 'idiom-nav-fixtures-'));
try {
  const {content, media} = contextualFixture();
  for (const [path, data] of [...compileContent(content, {includeFixtures: true}), ...media]) {
    const file = join(input, path);
    await mkdir(dirname(file), {recursive: true});
    await writeFile(file, data);
  }
  const result = spawnSync(process.execPath, [process.env.npm_execpath, 'exec', '--', 'docusaurus', 'build',
    '--config', 'tests/support/navigation.config.ts', '--out-dir', 'build-navigation'], {
    stdio: 'inherit',
    env: {...process.env, NO_UPDATE_NOTIFIER: '1', IDIOM_BASE_URL: '/IDiom/', IDIOM_NAVIGATION_FIXTURES: input,
      DOCUSAURUS_GENERATED_FILES_DIR_NAME: '.docusaurus-navigation', DOCUSAURUS_NO_PERSISTENT_CACHE: '1'},
  });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  await rm(input, {recursive: true, force: true});
}
