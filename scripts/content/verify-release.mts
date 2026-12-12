import {createHash} from 'node:crypto';
import {readFile, readdir} from 'node:fs/promises';
import {compileContent} from '../../src/domain/content/generate.mts';
import {readContent, verifyAudioFiles} from './input.mts';
import {assessPilot} from './publication.mts';
import {releaseIssues} from './release.mts';

function absent(error: NodeJS.ErrnoException): undefined {
  if (error.code !== 'ENOENT') throw error;
}

async function hasText(path: string) {
  return Boolean((await readFile(path, 'utf8').catch(absent))?.trim());
}

const content = await readContent('content');
const files = compileContent(content);
await verifyAudioFiles('content', content);
const pilot = assessPilot(content, files);
const {license} = JSON.parse(await readFile('package.json', 'utf8'));
const terms = await readdir('licenses', {recursive: true, withFileTypes: true}).catch(absent);
const auditFile = await readFile('specs/dependencies/release-audit.json', 'utf8').catch(absent);
const audit: unknown = auditFile === undefined ? undefined : JSON.parse(auditFile);
const evidence = audit && typeof audit === 'object' && 'evidence' in audit ? audit.evidence : undefined;
const issues = releaseIssues({
  pilotReady: pilot.status === 'ready',
  licenseReady: typeof license === 'string' && Boolean(license.trim()) && license.trim() !== 'UNLICENSED' &&
    await hasText('LICENSE') && await hasText('THIRD_PARTY_NOTICES.md') && Boolean(terms?.some((term) => term.isFile())),
  rightsReady: await hasText('specs/dependencies/distribution-rights.md'),
  lockfileSha256: createHash('sha256').update(await readFile('package-lock.json')).digest('hex'),
  audit,
  auditEvidenceReady: typeof evidence === 'string' &&
    /^specs\/verification\/(?:[\w-]+\/)*[\w.-]+\.md$/.test(evidence) && await hasText(evidence),
});

if (issues.length) {
  console.error(issues.map((issue) => `- ${issue}`).join('\n'));
  process.exitCode = 1;
} else {
  console.log('Revisión de publicación completa.');
}
