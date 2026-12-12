import {spawnSync} from 'node:child_process';

for (const [baseUrl, outputDir] of [['/', 'build'], ['/IDiom/', 'build-pages']]) {
  const env = {
    ...process.env,
    NO_UPDATE_NOTIFIER: '1',
    IDIOM_BASE_URL: baseUrl,
    IDIOM_OUTPUT_DIR: outputDir,
  };

  for (const args of [
    ['run', 'build', '--', '--out-dir', outputDir],
    ['run', 'verify:artifact'],
    ['run', 'test:artifact'],
  ]) {
    const result = spawnSync(process.execPath, [process.env.npm_execpath, ...args], {
      env,
      stdio: 'inherit',
    });
    if (result.error) throw result.error;
    if (result.status !== 0) process.exit(result.status ?? 1);
  }
}
